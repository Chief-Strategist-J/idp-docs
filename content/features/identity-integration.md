---
title: "Company sign-in and account status"
summary: "Manage workspace members, org directory, offboarding handovers, sign-in providers, repository approvals, active sessions, and delegated tokens."
order: 16
updated: 2027-01-01
---

# Company sign-in and account status

The **Identity** screen (under **Security / Identity**) links the platform to your company's sign-in system and handles day-to-day member lifecycle management. When opened inside the portal, it provides six tabs: **Members**, **Org directory**, **Offboarding**, **Issuers & Mappings**, **Repository approvals**, and **SCIM & WIF**. Identity audit events live under **Governance → Audit trail → Identity audit** (accessible from the **View identity audit in Audit trail** button in the header). A standalone **Audit** tab is only rendered if the component is mounted without `onOpenAuditTrail`.

## How the flow works

```mermaid
flowchart LR
    A["Register sign-in issuer"] --> B["Map directory group to role"]
    B --> C["Approve mapping and pending users"]
    C --> D["Connect Keycloak admin and invite members"]
    D --> E["Maintain org directory and repository approvals"]
    E --> F["Manage sessions, delegated tokens, or offboarding"]
```

## Portal tabs and step-by-step guide

| Tab / Section | Actions & inputs | Key rules & what happens next |
| --- | --- | --- |
| **Header summary bar** | **Trigger reconciliation**, **Refresh**, **View identity audit in Audit trail** | Displays live counts for **Issuers**, **Users**, **Sessions**, and **Mappings**. Reconciliation syncs users, groups, and status updates from the external directory. |
| **Members** | Filter cards (**Everyone**, per-role, **Pending**, **Invited**), search by name or email, **Invite people**, inline role selector, **Approve**, remove member, **Upload my photo** / **Replace my photo** / **Remove my photo**, **Keycloak admin connection** form, and tenant **Seat limit** / **Maximum photo size (bytes)** | Inviting, resending, revoking, and changing roles require a saved Keycloak admin connection and at least one **APPROVED** group-to-role mapping. Role changes save immediately and sign the member out. Removing a member is blocked (`409`) if they are the sole owner of any recorded item—use **Offboarding** first. |
| **Org directory** | **By team** and **Reporting line** views, search (`Name, role, team or city`), **Show in chart**, **Copy email**, and **Edit profile** (`Title`, `Team`, `Manager`, `Based in`, `Time zone`, `Joined`) | Displays team headcount bars, local time per time zone, reporting chain, and direct reports. A member cannot be set as their own manager (`manager_id <> user_id`). |
| **Offboarding** | Choose **Person leaving** → assign receivers for every solely owned item → pick **Last day** (`SCHEDULED`) or **Now** (`NOW`) → **Schedule offboarding** / **Offboard now**; cancel scheduled offboardings with a reason | Enforces handover blockers with no override: every solely owned item in a recorded category must have an active receiver with an email. You cannot offboard yourself. See the offboarding state machine and partial-wiring note below. |
| **Issuers & Mappings** | **Register OpenID Connect issuer** (**Issuer URL**, **Client ID**, optional **JSON Web Key Set URI**, **Multi-factor authentication required in production**, **External party**) and **Create group-to-role mapping** (**Group ID**, **Role name**, **Scope**) with **Approve** / **Revoke** | Trusts your company sign-in provider and maps directory groups to platform roles. Both the mapping and any newly synced pending user must be approved before access turns on. |
| **Repository approvals** | Register and approve CI trust rules linking a repository, service, environment, numeric **Owner ID condition**, and protected refs | Blocks deployments from unapproved repositories. The same `RepositoryApproval` prompt also appears inline where deployments run when an approval is missing. |
| **SCIM & WIF** | Approve *PENDING_APPROVAL* users, run **Step-up verification** or **Revoke** on active sessions, and submit **Delegated token exchange (Workload Identity Federation)** (**Session ID**, **Agent ID**, **Delegating subject**, **Target audience**, **Time to Live (seconds)** 30–3600) | Step-up records stronger verification; **Revoke** ends the session immediately. Delegated token exchange issues short-lived tokens for automation acting on an active session's behalf. |

### Member settings, photos, and Keycloak admin connection

- **Seat limit & photo size (`identity_member_settings`):** Stored server-side per tenant with optimistic concurrency (`If-Match`). Both values must be positive when set; neither has a default row until an admin saves one.
- **Profile photos (`identity_member_photos`):** Uploaded as base64 JSON (`PUT /api/v1/identity/me/photo`) and served with `X-Content-Type-Options: nosniff` and `Cache-Control: private, no-store`. Image type (`image/png`, `image/jpeg`, `image/webp`) is detected from content bytes, not filenames. Uploads remain disabled until an admin sets **Maximum photo size (bytes)** (which also cannot exceed the platform request body ceiling after base64 decoding).
- **Keycloak admin connection (`identity_idp_admin`):** Stores **Server URL** (`http` or `https`), **Realm**, **Client ID**, optional **Invite link lifetime (hours)** (empty uses the realm default), and a **secret reference** (`secret_ref`) pointing to the secret store. The raw client secret is accepted on save and never returned by `GET`.
- **Invites (`identity_invites`):** Emails must be valid and not already belong to a member or pending invite; seats are checked when `seat_limit` is set (`active + invited < seat_limit`). Every invite mutation requires an active Keycloak admin connection; if creating the invite fails after creating the provider user, the service attempts to delete the orphaned provider user and audits any failure (`member.invite_orphaned`).
- **Role changes:** Only change membership across approved mapped groups in the configured Keycloak realm. Users cannot change their own role, and users signing in through a different issuer than the configured realm are rejected (`409`).

### Offboarding lifecycle and handover blockers

```mermaid
stateDiagram-v2
    [*] --> SCHEDULED: "POST .../schedule (mode=SCHEDULED, future executeAt)"
    [*] --> RUNNING: "POST .../schedule (mode=NOW)"
    SCHEDULED --> CANCELLED: "POST .../cancel (reason + If-Match)"
    SCHEDULED --> RUNNING: "Lifecycle worker picks up due execute_at"
    RUNNING --> COMPLETED: "Transfers + provider disable + suspend succeed"
    RUNNING --> PARTIAL_FAILED: "Step fails (records failed_step & failure)"
    PARTIAL_FAILED --> RUNNING: "Re-run offboarding to finish remaining steps"
```

When executing offboarding, steps run in order and are safe to repeat:

1. **Blockers check:** Every solely owned item in recorded categories must map to an active receiver (not the leaving user) who has an email. Otherwise the request fails with `409` (`BLOCKERS_REMAINING`).
2. **Ownership transfers:** Each planned item is transferred to its chosen receiver and audited (`offboarding.transferred`).
3. **Identity provider disable:** Only runs when a Keycloak admin connection is configured and the user's issuer ends with `/realms/<realm>`.
4. **Suspend & revoke sessions:** Suspends the user (or revokes access if already suspended) and signs out active sessions.

> **Current wiring gap:** `OwnershipCategories` defines six categories (`services`, `repositories`, `servers`, `connectors`, `secrets`, `clusters`), but **only `services` is currently wired** in `src/app/compose.go` via `SetOwnershipSource`. The UI explicitly notes: *"No owner recorded for ..., so they are not checked."*

### Visual guides

![Identity Console Issuers and Mappings tab showing provider registration and group-to-role mapping forms](/screenshots/step-identity-1-issuers.png)

*Issuers & Mappings tab: register OpenID Connect issuers and create/approve group-to-role mappings.*

![Identity Console SCIM and WIF tab showing synced users, active sessions, and delegated token exchange](/screenshots/step-identity-2-scim.png)

*SCIM & WIF tab: approve pending directory users, manage active sessions, and issue delegated tokens.*

![Identity Settings tab showing Tokens and Sessions timeout options](/screenshots/step-identity-4-settings.png)

*Portal Settings tab: token/session lifetime preferences (such as user token lifetime, CI token lifetime, idle timeout, max session duration, step-up window, directory sync interval, and max delegation hops) remain **browser-only reference preferences**, unlike the server-backed member settings and Keycloak admin connection on the **Members** tab.*

## REST API endpoints

Write endpoints use idempotency middleware (`WrapRequired` on mutations, `Wrap` optional on OIDC callback and token exchange). Routes wrapped with `requireOwnIdentity` reject requests whose body `tenantId` or `approver` disagrees with the authenticated principal (`403`).

| Group | Method & path | Guard | Notes |
| --- | --- | --- | --- |
| **Members & photos** | `GET /api/v1/identity/members` | `auth:read` | Filters: `status`, `role`, `q`; cursor paginated |
| | `GET /api/v1/identity/directory` | Signed in | Lightweight directory list; cursor paginated |
| | `GET /api/v1/identity/member-summary` | `auth:read` | Role/status counts, invited count, and tenant settings (`ETag` version) |
| | `PUT /api/v1/identity/member-settings` | `auth:write` | Idempotent; supports `If-Match` version |
| | `GET /api/v1/identity/members/{id}/photo` | Signed in | Returns raw image bytes (`nosniff`, `private, no-store`) |
| | `PUT /api/v1/identity/members/{id}/role` | `auth:write` | Idempotent; optional `If-Match`; signs member out |
| | `GET \| PUT \| DELETE /api/v1/identity/me/photo` | Signed in | Writes are idempotent; `PUT` accepts base64 JSON `data` |
| **Admin, invites & org** | `GET \| PUT /api/v1/identity/idp-admin` | `auth:read` / `auth:write` | `PUT` idempotent; secret accepted on write, never returned |
| | `GET \| POST /api/v1/identity/invites` | `auth:read` / `auth:write` | `POST` idempotent; creates provider user, assigns group, sends invite |
| | `POST /api/v1/identity/invites/{id}:resend` | `auth:write` | Idempotent; resends invite email |
| | `PUT /api/v1/identity/invites/{id}/role` | `auth:write` | Idempotent; moves provider group membership |
| | `DELETE /api/v1/identity/invites/{id}` | `auth:write` | Idempotent; deletes provider user and invite record |
| | `GET /api/v1/identity/org` | Signed in | Org directory entries with profile and photo timestamp |
| | `PUT /api/v1/identity/org/{userId}` | `auth:write` | Idempotent; supports `If-Match` version |
| **Offboarding** | `GET /api/v1/identity/offboarding/{userId}/preview` | `auth:read` | Owned items by category, active sessions, roles, groups, provider status, existing record |
| | `POST /api/v1/identity/offboarding/{userId}/schedule` | `auth:write` | Idempotent; `mode: "NOW"` or `"SCHEDULED"` with future `executeAt` |
| | `POST /api/v1/identity/offboarding/{userId}/cancel` | `auth:write` | Idempotent; requires non-empty `reason`; optional `If-Match` |
| **OIDC & sessions** | `GET /api/v1/identity/oidc/authorize`, `POST /api/v1/identity/oidc/callback`, `POST /api/v1/identity/oidc/backchannel-logout`, `POST /api/v1/identity/ssf/events`, `POST /api/v1/identity/sessions:refresh`, `POST /api/v1/identity/sessions:logout` | Public / provider (`logout` signed in + idempotent) | Browser sign-in, refresh, logout, backchannel logout, and SSF events |
| **SCIM & mappings** | `GET \| POST /api/v1/identity/scim/v2/Users`, `GET \| PATCH \| PUT \| DELETE /api/v1/identity/scim/v2/Users/{id}`, `GET \| POST /api/v1/identity/scim/v2/Groups`, `... /scim/v2/Groups/{id}`, `POST /api/v1/identity/reconcile:trigger`, `GET \| POST /api/v1/identity/group-mappings`, `... /group-mappings/{id}`, `POST /api/v1/identity/group-mappings:approve` | `auth:read` / `auth:write` | Directory provisioning, reconciliation, and group role mappings |
| **Providers, users, sessions** | `GET \| POST /api/v1/identity/providers`, `GET \| POST /api/v1/identity/issuers`, `GET \| PATCH \| DELETE /api/v1/identity/users/{id}`, `POST /api/v1/identity/users:approve`, `GET /api/v1/identity/sessions`, `GET \| DELETE /api/v1/identity/sessions/{id}` | `auth:read` / `auth:write` | Issuer registration, user approval/removal, and session inspection/revocation |
| **Trust, WIF & audit** | `GET \| POST /api/v1/identity/ci-trust`, `GET \| POST \| DELETE /api/v1/identity/ci-trust/{id}`, `POST /api/v1/identity/tokens:exchange` (`auth:execute`), `POST /api/v1/identity/mfa:step-up` (`auth:write`), `POST /api/v1/identity/break-glass:activate` (`auth:execute`), `GET \| POST /api/v1/identity/workload-identities` (`infrastructure`), `GET /api/v1/identity/audit-logs` (`audit-logs:read`) | Resource-scoped | Repository approvals, token exchange, MFA step-up, break-glass, workload identities, and identity audit events |

## Database tables and Row-Level Security

Recent migrations added six tenant-isolated tables under schema `identity_integration` (all with `ENABLE` + `FORCE ROW LEVEL SECURITY`):

| Migration | Table | Key constraints & RLS |
| --- | --- | --- |
| `20270101190000` | `identity_member_settings` | PK `(tenant_id)`; `seat_limit > 0`, `max_photo_bytes > 0`; RLS on `app.current_tenant_id`; `SELECT, INSERT, UPDATE` granted to `svc_identity_integration` |
| `20270101190000` | `identity_member_photos` | PK `(tenant_id, user_id)`; `content_type IN ('image/png', 'image/jpeg', 'image/webp')`; RLS on `app.current_tenant_id`; `SELECT, INSERT, UPDATE, DELETE` granted |
| `20270101230000` | `identity_idp_admin` | PK `(tenant_id)`; stores `secret_ref` only; `invite_lifetime_hours > 0`; RLS on `app.current_tenant_id`; `SELECT, INSERT, UPDATE` granted |
| `20270101230000` | `identity_invites` | PK `(tenant_id, id)`; unique `(tenant_id, email)`; RLS on `app.current_tenant_id`; `SELECT, INSERT, UPDATE, DELETE` granted |
| `20270101230000` | `identity_member_profiles` | PK `(tenant_id, user_id)`; FK to `identity_users` for `user_id` and `manager_id`; `CHECK (manager_id <> user_id)`; RLS on `app.current_tenant_id` |
| `20270101260000` | `identity_offboardings` | PK `(tenant_id, id)`; unique `(tenant_id, user_id)`; `status IN ('SCHEDULED', 'RUNNING', 'COMPLETED', 'PARTIAL_FAILED', 'CANCELLED')`; partial index `identity_offboardings_due_idx` on `(execute_at) WHERE status = 'SCHEDULED'`; RLS allows tenant match **or** `app.statement_scope = 'platform'` for `svc_platform_worker` (read-only grant) so the lifecycle worker can pick up due jobs |

## Common mistakes & troubleshooting

- **Invite or role-change buttons are disabled on Members:** Confirm a **Keycloak admin connection** is saved and at least one group-to-role mapping is **APPROVED** under **Issuers & Mappings**.
- **Photo upload is rejected:** An admin must set **Maximum photo size (bytes)** first, and the file content must be a valid PNG, JPEG, or WebP image within both that limit and the server body-size ceiling.
- **Cannot remove or offboard a member:** The member is the sole owner of a recorded item (currently checked for `services`). Assign an active receiver on the **Offboarding** tab first.
- **Users synced from the directory still cannot act:** Check **SCIM & WIF** or **Members** for *PENDING_APPROVAL* status, click **Approve**, and verify their group has an approved mapping.
- **Delegated token exchange is rejected:** Ensure the **Session ID** is active and **Time to Live (seconds)** is between 30 and 3600.

## Real Platform Portal screen

![Real Platform Portal screen for Company sign-in and account status](/screenshots/portal-identity-integration.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Live on the **Identity** screen: **Members** (directory, seat limits, profile photos, Keycloak admin connection, invites, inline role changes), **Org directory** (team & reporting-line views, editable profiles), **Offboarding** (preview, handover blockers, scheduled & immediate runs, cancellation, lifecycle worker), **Issuers & Mappings**, **Repository approvals**, and **SCIM & WIF**. Identity audit viewing is consolidated under **Governance → Audit trail → Identity audit**.

**Known gaps:** Only `services` ownership is currently wired for offboarding handover checks (`repositories`, `servers`, `connectors`, `secrets`, and `clusters` are unrecorded). Portal **Settings** tab token/session lifetime values remain browser-only.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Access permissions](/docs/features/role-based-access-control)
- [Permanent activity log](/docs/features/platform-audit-trail)
