---
title: "Permanent activity log"
summary: "Review the unified tamper-evident audit timeline, filter by category or tier, inspect before/after changes, export CSV or JSON, and manage retention settings."
order: 21
updated: 2027-01-01
---

# Permanent activity log

The **Audit trail** screen (under **Governance / Audit trail**) is the platform's unified, append-only record book. When mounted in the portal shell, it presents two tabs:

- **Platform events** — the immutable ledger timeline with KPI counts, category pills, keyword/tier filters, before-and-after change diffs, raw event inspection, CSV/JSON export, and server-backed retention settings.
- **Identity audit** — identity events moved out of the **Identity** screen so audit review lives in one place (backed by `GET /api/v1/identity/audit-logs`).

## How the flow works

```mermaid
flowchart LR
    A["Open Audit trail → Platform events"] --> B["Load ledger summary and timeline"]
    B --> C["Filter by server category / Sensitive pill"]
    C --> D["Refine loaded rows by keyword or Tier"]
    D --> E["Expand Raw event or Load older"]
    E --> F["Export CSV / JSON or set Retention"]
```

## Portal screen and step-by-step guide

| Step | Screen / Control | What you provide | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Summary KPI cards** | Automatic on load or **Refresh** | Shows **Loaded events** (immutable stream), **Tier 0 critical**, **Denied / Failed**, and **PII redacted** counts for loaded events | Updates immediately whenever events refresh or older pages load |
| 2 | **Category & Sensitive pills** | Click **All**, a category (*Members*, *Roles*, *Security*, *Deployments*, *Infrastructure*, *Connectors*, *Billing*, *Workspace*), or **Sensitive** *(shown only when count > 0)* | Filters **on the server** via `GET /api/v1/audit/events` and resets the cursor | Shows matching event counts from `GET /api/v1/audit/summary` and reloads the timeline |
| 3 | **Filter events** & **Tier** | Keyword (actor, verb, resource, event type, outcome) and **Tier** (*All tiers*, *Tier 0*, *Tier 1*) | Quickly narrows the events **currently loaded in your browser** | Filters the visible timeline rows without calling the server |
| 4 | **Audit timeline** (`AuditTimeline`) | Expand **Raw event** on any row | Groups events by day (*Today*, *Yesterday*, or date) with category icon, actor name, action verb, target, inline **before → after** diff badges, **Sensitive** / outcome / **Tier** / **Redacted** badges | Reveals the full raw JSON record when expanded |
| 5 | **Load older** | Click below the timeline if visible | Fetches the next keyset page using `nextCursor` | Appends older historical events |
| 6 | **Export CSV** / **Export JSON** *(+ **Export next file**)* | Click desired format | Downloads matching events, newest first, as `audit-events.csv` or `audit-events.json` | If results exceed `api.page.max_limit`, `X-Next-Cursor` is returned and **Export next file** appears for the next chunk |
| 7 | **Retention setting** disclosure | **Keep audit events for (days)** (integer ≥ 1) → save | Persists your tenant's retention setting in Postgres (`PUT /api/v1/audit/retention`) with optimistic concurrency | Writes a `retention_changed` audit event and increments `retentionVersion` |
| 8 | **Identity audit** tab | No extra input needed; click **Refresh** to reload | Reviews identity-specific events (issuers, mappings, users, sessions, offboarding, member settings) | Shows **Event**, **Actor**, **Target**, **Detail**, and **Time** from `GET /api/v1/identity/audit-logs` |

## REST API endpoints

The audit router fails closed with `503` if RBAC middleware is absent. `PUT /api/v1/audit/retention` also returns `503` if idempotency middleware is absent. All queries use a **closed schema**: unknown or repeated query parameters return `400`.

| Method & path | Guard | Allowed query params / headers | Behavior |
| --- | --- | --- | --- |
| `GET /api/v1/audit/events` | `audit:read` | `limit`, `cursor`, `category`, `sensitive=true`, `order=asc\|desc` | Keyset-paginated events; `Cache-Control: no-store`. Over-max `limit` returns `400` (never silently capped). Cursor must match sort key. |
| `GET /api/v1/audit/summary` | `audit:read` | None (any query param returns `400`) | Returns `total`, `sensitive`, `categories`, `retentionDays` (`null` if unset), and `retentionVersion` (also sent as `ETag`; `0` when unset). |
| `GET /api/v1/audit/export` | `audit:read` | `format=csv\|json` *(required)*, `cursor`, `category`, `sensitive=true` | Downloads filtered events newest first up to `api.page.max_limit`. Returns `X-Next-Cursor` when more rows remain. CSV prefixes formula-leading cells (`=`, `+`, `-`, `@`, `\t`, `\r`) with `'`. |
| `PUT /api/v1/audit/retention` | `audit:update` | `Idempotency-Key` and `If-Match` *(required)*; strict body `{"retentionDays": <int >= 1>}` | Persists tenant retention period and records a `retention_changed` event; returns updated `ETag`. Stale version returns `412`. |

## Database table and Row-Level Security

| Migration | Table | Key constraints & RLS |
| --- | --- | --- |
| `20270101180000` | `platform_audit_trail.retention_settings` | PK `(tenant_id)`, **no default row** per tenant; `retention_days >= 1`; `version >= 1`; `ENABLE` + `FORCE ROW LEVEL SECURITY` for `svc_platform_audit_trail` on `app.current_tenant_id`; `REVOKE ALL FROM PUBLIC`; `GRANT SELECT, INSERT, UPDATE` only |

## Key domain rules & honest gaps

- **Immutable ledger & redaction:** Events are CloudEvents-style records (`id` UUIDv7, `type` matching `<feature>.audit.<verb_past>.v<n>`, `tier` `0` or `1`, `outcome.status` in `success` / `failure` / `denied`) redacted before storage (`[REDACTED_PII]` marker) and returned as stored. No user can edit or delete entries.
- **Sensitive event gating:** Sensitive events are hidden from `events`, `summary` counts, and `export` unless the caller holds `audit:read-sensitive` (checked via `RBACMiddleware.Allows()`).
- **Retention setting vs automatic purge:** `PUT /api/v1/audit/retention` persists each tenant's chosen `retention_days` value and audits the change (`retention_changed`), **but automatic deletion/archival of expired ledger rows is not implemented by this router or migration**; records remain append-only.
- **Permission naming mismatch:** `platform-audit-trail` guards `/api/v1/audit/*` with `audit:read` and `audit:update` (plus `audit:read-sensitive`), whereas `identity-integration` guards `/api/v1/identity/audit-logs` with `audit-logs:read`, and the RBAC custom role catalog includes `audit-logs:read` and `audit:read-sensitive` rather than `audit:read` / `audit:update`.
- **Client-side vs server-side filters:** The category pills and **Sensitive** pill query the server. The **Filter events** keyword box and **Tier** dropdown only filter events already loaded in your browser—click **Load older** first when searching older history.

## Common mistakes & troubleshooting

- **Cannot find an older event with the keyword box:** **Filter events** and **Tier** only scan loaded rows. Click **Load older** to fetch earlier pages, or select a server-side category pill first.
- **Export does not contain the entire history in one file:** Each export call returns at most `api.page.max_limit` events. When **Export next file** appears (from the `X-Next-Cursor` response header), click it to download the next chunk.
- **Retention save fails with precondition error:** Another admin updated the retention setting since you loaded the page. Click **Refresh** and save again.
- **Trying to edit or delete a mistaken entry:** The ledger is permanently append-only. Perform the corrective action so both the original and corrective entries remain visible.

## Real Platform Portal screen

![Real Platform Portal screen for Permanent activity log](/screenshots/portal-platform-audit-trail.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Live on **Governance → Audit trail**: unified **Platform events** and **Identity audit** tabs, KPI summary cards, server-side category and sensitive filtering (gated by `audit:read-sensitive`), timeline view with before/after diffs and raw JSON expansion, cursor pagination (**Load older**), formula-safe CSV/JSON export with continuation cursor, and server-backed per-tenant retention settings.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Safe storage for passwords and keys](/docs/features/secrets-management)
- [Access permissions](/docs/features/role-based-access-control)
