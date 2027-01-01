---
title: "Outage and alert coordination"
summary: "Declare and triage incidents, inspect timelines and per-app incident lists, run structured on-call handoffs with read-back confirmation, and configure tenant escalation."
order: 24
updated: 2027-01-01
---

# Outage and alert coordination

The **Incidents** screen (under **Site Reliability Engineering / Incidents**) provides an interactive incident triage console with summary counters (**Loaded**, **Open / paged**, **Acknowledged**, **Resolved**) and three tabs: **Incidents**, **App incidents**, and **On-call handoff**. All mutations run against the live backend with RBAC enforcement, idempotency keys, and optimistic concurrency (`If-Match` / `ETag`).

## How the flow works

```mermaid
flowchart LR
    A["Alertmanager webhook or manual declare"] --> B["Incident declared / on_call_paged"]
    B --> C["Acknowledge incident"]
    C --> D["Edit details / append timeline notes"]
    D --> E["Resolve incident"]
    B --> F["On-call handoff snapshots open incidents"]
    F --> G["Recipient reads back & confirms flagged notes"]
    G --> H["Recipient accepts handoff (final)"]
    F -->|"Unaccepted past grace period"| I["Worker pages configured target once"]
```

## Portal UI tabs & step-by-step guide

| Tab | Section / Action | Information you need | What happens next |
| --- | --- | --- | --- |
| **Incidents** | **Declare manual incident** → **Declare incident** | **Title**, **Severity** (`sev1`–`sev4`, default `sev3`), **Service** (required); optional **Cluster**, **Environment**, **Note** | Creates the incident, loads its detail panel and timeline, and refreshes the table. |
| **Incidents** | **Incidents** table (**Refresh**, **Load more**) | Cursor-paginated list showing ID, Title, Service, Severity, State, Opened, Version | Row actions: **Details** (opens metadata + paginated **Timeline**), **Edit** (opens PATCH modal for non-resolved incidents), **Acknowledge** (`declared` or `on_call_paged`), and **Resolve** (with confirmation modal). |
| **App incidents** | **Application incidents** → **Load incidents** | **Application ID** (`app_<26 hex characters>`) and optional **Status** (`OPEN`, `ACKNOWLEDGED`, `RESOLVED`) | Loads a cursor-paginated list of incidents associated with that application. |
| **On-call handoff** | **Escalation of unaccepted handoffs** → **Save** | **Grace period (minutes)** (whole number ≥ 1) and **Notify (pager target)** (must match a tenant-configured target) | Persists tenant escalation settings on the server with `ETag` / `If-Match`. When unset (`version: 0`), nothing escalates. |
| **On-call handoff** | **New shift handoff** → **Create handoff** | **Hand off to** (incoming responder via directory picker; cannot be yourself) and optional free-form notes (**Note**, **Needs confirmation**, required **Due** timestamp when flagged) | Snapshots open incidents assigned to the sender automatically, prepends them before free-form notes, and creates a `submitted` handoff. |
| **On-call handoff** | **Shift handoffs** → **Open** | Pick any handoff row (shows sender, recipient, timestamp, optional **Escalated** badge, and `submitted`/`accepted` state) | Opens **Handoff notes** with read-back checkboxes, **Who checks it** owner pickers + confirmation checkboxes for flagged notes, a read-back progress bar, and **Accept handoff**. |

## On-call handoff workflow & escalation rules

- **State machine:** `submitted` → `accepted`. Accepted handoffs are final and immutable (enforced by both domain rules and the `oncall_handoffs_guard_update` database trigger).
- **Check order on changes:** The backend validates (1) caller is the recipient (`toUserId == actor`, otherwise `403`), (2) `If-Match` matches the handoff version (otherwise `412`), and (3) handoff state is still `submitted` (otherwise `409`).
- **Note invariants:** Open incidents assigned to the sender are snapshotted with `severity` and `stateAtSnapshot` (and compared to `currentState` when viewed). Free-form notes require `dueAt` if and only if `needsConfirmation` is `true`. Total notes (snapshotted incidents + free-form notes) cannot exceed `MaxListLimit`.
- **Accept preconditions:** **Accept handoff** stays blocked until every note has `readBackAt` recorded and every note with `needsConfirmation: true` has both `ownerUserId` and `confirmedAt` set.
- **No default escalation:** There is no default row in `incident_management.oncall_handoff_settings`. A tenant with no saved setting never escalates.
- **One-time worker escalation:** When a tenant configures `graceMinutes` and a valid `notifyTarget`, the background worker scans unaccepted handoffs past their grace period and pages the target **outside** the database transaction using a deterministic dedup key (`Hash(tenantID, handoffID, target)`). It chooses the highest severity across the handoff notes (defaulting to `sev4`). On success, `escalated_at` and `escalation_tried_at` are saved with an outbox event without incrementing `version`; on failure, only `escalation_tried_at` is recorded so retries can re-page with the same dedup key.

## REST API endpoints

All operator routes are guarded by RBAC on the `incidents` resource and fail closed (`503`) if RBAC middleware is absent. `POST`, `PUT`, and `PATCH` mutations require `Idempotency-Key`.

| Method & Path | Permission | Notes |
| --- | --- | --- |
| `POST /webhooks/alertmanager/v1` | Webhook credential path | Alertmanager ingestion webhook (not on operator RBAC). |
| `GET /api/v1/incidents` | `incidents:read` | Cursor-paginated incident list. |
| `POST /api/v1/incidents` | `incidents:write` | Declares a manual incident. |
| `GET /api/v1/incidents/{incidentId}` | `incidents:read` | Returns incident detail with `ETag`. |
| `PATCH /api/v1/incidents/{incidentId}` | `incidents:write` | Updates title, severity, optional status (`acknowledged`/`resolved`), or appends a note. |
| `GET /api/v1/incidents/{incidentId}/timeline` | `incidents:read` | Cursor-paginated incident timeline. |
| `POST /api/v1/incidents/{incidentId}/timeline` | `incidents:write` | Appends a timeline update. |
| `GET /api/v1/incidents/overview` | `incidents:read` | Incident overview summary. |
| `POST /api/v1/incidents:acknowledge` | `incidents:write` | Transitions an incident to `acknowledged` (uses `If-Match`). |
| `POST /api/v1/incidents:resolve` | `incidents:write` | Transitions an incident to `resolved` (uses `If-Match`). |
| `GET /api/v1/apps/{appId}/incidents` | `incidents:read` | Lists incidents for an application (`app_<26 hex>`). |
| `GET /api/v1/oncall-handoffs` | `incidents:read` | Cursor-paginated handoff list. |
| `POST /api/v1/oncall-handoffs` | `incidents:write` | Creates a handoff (`201 Created`, `Location`, `ETag`). |
| `GET /api/v1/oncall-handoffs/{handoffId}` | `incidents:read` | Returns handoff detail with notes and `ETag`. |
| `POST /api/v1/oncall-handoffs:read-back` | `incidents:write` | Requires `If-Match`; marks a note position read back by the recipient. |
| `POST /api/v1/oncall-handoffs:confirm` | `incidents:write` | Requires `If-Match`; assigns `ownerUserId` and confirms a flagged note. |
| `POST /api/v1/oncall-handoffs:accept` | `incidents:write` | Requires `If-Match`; transitions handoff to final `accepted` state. |
| `GET /api/v1/oncall-handoff-settings` | `incidents:read` | Returns `graceMinutes`, `notifyTarget`, `version`, available `targets`, and `ETag` (`"0"` if unset). |
| `PUT /api/v1/oncall-handoff-settings` | `incidents:update` | Requires `If-Match`; saves tenant escalation setting. |

## Database schema & RLS

Migrations `20270101160000_add_oncall_handoffs.up.sql` and `20270101250000_add_oncall_handoff_escalation.up.sql` add three tables with `ENABLE` and `FORCE ROW LEVEL SECURITY` (revoked from `PUBLIC`):

- `incident_management.oncall_handoffs` — PK `(tenant_id, id)`, `CHECK (from_user_id <> to_user_id)`, `state IN ('submitted', 'accepted')`, `version >= 1`, `CHECK ((state = 'accepted') = (accepted_at IS NOT NULL))`, plus `escalated_at` and `escalation_tried_at` columns and partial index `idx_oncall_handoffs_unescalated`. Protected by `oncall_handoffs_guard_update` trigger (rejects updates once `accepted`).
- `incident_management.oncall_handoff_notes` — PK `(tenant_id, handoff_id, position)`, FK to `oncall_handoffs` and optional FK to `incidents` (`ON DELETE RESTRICT`), `CHECK (position >= 1 AND body <> '')`, and `CHECK (confirmed_at IS NULL OR (needs_confirmation AND owner_user_id <> ''))`.
- `incident_management.oncall_handoff_settings` — PK `(tenant_id)` (no default row), `CHECK (grace_minutes >= 1)`, `CHECK (notify_target <> '')`, `version >= 1`.
- **RLS policies & grants:** `svc_incident_management` is scoped to `tenant_id = current_setting('app.current_tenant_id', true)` with column-scoped `UPDATE` grants (`state, version, accepted_at, escalated_at, escalation_tried_at` on handoffs; `read_back_at, owner_user_id, confirmed_at` on notes). `svc_incident_management_worker` has read-only (`SELECT`, `USING (true)`) policies on `oncall_handoffs` and `oncall_handoff_settings` to locate due unaccepted handoffs across tenants.

## Common mistakes & troubleshooting

- **Cannot accept a handoff:** Confirm you are signed in as the recipient (`toUserId`), every note has **Read back** checked, and every note marked **Needs confirmation** has an owner selected and confirmed.
- **No pager targets shown in Escalation of unaccepted handoffs:** The dropdown only shows targets configured for your tenant. If empty, the alert reads `"No pager target is configured for your tenant."` and escalation cannot be saved until a target is configured.
- **Stale version error (`412 Precondition Failed`):** Another action updated the incident, handoff, or escalation setting since you loaded it. Refresh or reopen the record to fetch the latest `ETag` before retrying.
- **Handoff creation rejected with same user:** `fromUserId` and `toUserId` must differ; pick another incoming responder.

## Frequently asked questions

**What happens if we do not configure handoff escalation?**
Nothing escalates automatically. Because there is no default row in `oncall_handoff_settings`, unaccepted handoffs stay in `submitted` state until a tenant explicitly sets a grace period and pager target.

**Does escalating an unaccepted handoff break optimistic concurrency for the recipient?**
No. Recording `escalated_at` and `escalation_tried_at` commits with its outbox event without incrementing the handoff `version`.

## Real Platform Portal screen

![Real Platform Portal screen for Outage and alert coordination](/screenshots/portal-incident-management.png)

> Preview shown in signed-out mode so no private data is exposed (and may reflect an earlier portal shell). Sign in inside the portal to use the live **Incidents**, **App incidents**, and **On-call handoff** tabs.

## Current status

**Ready to use** — Manual incident declaration, triage actions (edit, acknowledge, resolve), timeline inspection, application incident queries, structured on-call handoffs with read-back/confirmation, and server-backed tenant handoff escalation are live.

## Related guides

- [Live activity and health view](/docs/features/centralized-observability)
- [Service reliability goals](/docs/features/slo-management)
- [Backup and recovery](/docs/features/disaster-recovery)
