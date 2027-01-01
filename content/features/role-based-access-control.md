---
title: "Access permissions"
summary: "Manage custom roles, review two-person access requests, bulk extend or revoke guest grants with undo, inspect your identity, and test permissions."
order: 15
updated: 2027-01-01
---

# Access permissions

The **Role-Based Access Control** screen (under **Security / Role-Based Access Control**) manages who can perform each action across the platform. When signed in, the **Console** tab shows:

1. **Access requests** — queue for requesting and approving standing or temporary role elevation.
2. **Guest extensions** — bulk preview, extend, revoke, and timed undo for temporary guest grants (approvers only).
3. **Roles and permissions** — interactive matrix comparing locked built-in roles with editable tenant custom roles.
4. **Your identity**, **Check a permission**, and **Temporary access and governance** — inspect your active session, test a permission, request/revoke a JIT grant, validate role hierarchy, and run least-privilege analysis.

## How the flow works

```mermaid
flowchart LR
    A["Sign in to portal"] --> B["Review Access requests or Guest extensions"]
    B --> C["Edit custom roles in Roles and permissions"]
    C --> D["Check a permission"]
    D -->|"Denied / PlatformAdmin needed"| E["File access request"]
    E --> F["Second approver approves or declines"]
    F --> G["Binding or JIT grant created in same transaction"]
```

## Portal sections and step-by-step guide

| Section / Tab | Actions & inputs | Key rules & what happens next |
| --- | --- | --- |
| **Sign in** *(when signed out)* | Provider sign-in button or **Subject ID**, **Tenant ID**, **Role** (*Developer*, *PlatformAdmin*, *Viewer*) → **Issue token** | Establishes your active session and loads your identity, matrix, requests, and (if allowed) guest grants. |
| **Access requests** | Tabs **Pending**, **Approved**, **Declined**; **Ask for access** (**Role**, **Project**, **Reason**, **Hours**); **Cancel request** (requester); **Approve** / **Decline** (approver); **Settings** modal (approver) | Non-approvers only see their own requests. Leaving **Hours** empty requests a standing role binding; entering hours requests a temporary grant (requires a target and ≤ 4 hours). Approving writes the binding or JIT grant in the same database transaction and invalidates the requester's permit cache. |
| **Guest extensions** *(approvers only)* | Scope picker by namespace, **Select all active guests**, **Days to add**, live **If you save** preview (**Renewed**, **Still ending**, **Revoked, never reactivated**), **Save**, **Revoke**, **Undo batch** | Previewing performs no writes. Extending requires **Maximum guest lifetime (days)** to be set in **Access settings** first. Each batch can be undone until its `undoUntil` timestamp passes. Revoked grants are never reactivated. |
| **Roles and permissions** | Collapsible areas (**Services**, **Source control**, **Infrastructure**, **Observability**, **Audit**, **People and access**), checkboxes for custom roles, **Create role** (`New role name`, `What it is for`), side panel (**Add a person**, remove member, **Delete role**) | Built-in roles are read-only and cannot be changed or deleted. Sensitive permissions trigger a confirmation modal before adding. You can only add permissions you hold yourself. Deleting a custom role is refused while anyone still holds it. |
| **Your identity** | Read-only summary of **You**, **Tenant ID**, and **Roles** | Confirms the active signed-in principal used for all checks. |
| **Check a permission** | **Resource** (*Service catalog*, *Infrastructure*, *Everything*) and **Action** (*Read*, *Write*, *Admin*) → **Check** | Displays **Granted** or **Denied** with the evaluation reason. |
| **Temporary access and governance** | **Request temporary grant**, **Revoke**, **Validate role hierarchy**, **Analyze least privilege** | Creates or revokes a JIT grant, checks role inheritance for cycles, and reports least-privilege findings. |
| **History** tab | Active signed-in session | Displays live **You** (current identity) and **Temporary grants** records. |
| **Settings** tab | **Time rules**, **Engine**, and **Quota** | Reference preferences (**Access window start/end hour**, **Policy decision timeout**, **Development and staging quota**) saved **in this browser only**. Server-backed access request/guest settings live in the **Settings** modal on the **Access requests** card. |

## Key domain rules

### Custom role locks & permission catalog

- **Built-in roles are locked:** Attempting to update or delete a built-in role returns `403`.
- **Closed permission catalog:** Custom roles may only include the 15 resource/action pairs in `PermissionCatalog`:
  - **Services:** `service-catalog:read`, `service-catalog:write`, `service-catalog:update`
  - **Source control:** `source-control:read`, `source-control:execute`
  - **Infrastructure:** `infrastructure:read`, `infrastructure:write`, `infrastructure:scale`, `infrastructure:execute` *(sensitive)*
  - **Observability:** `observability:read`
  - **Audit:** `audit-logs:read`, `audit:read-sensitive` *(sensitive)*
  - **People and access:** `auth:read`, `auth:write` *(sensitive)*, `auth:execute` *(sensitive)*
- **No privilege escalation:** When creating or updating a custom role, you must already hold any permission being **added** (`403` otherwise); keeping or removing existing permissions is allowed.
- **Optimistic locking & cache invalidation:** Updating or deleting a custom role requires `If-Match` with the role's current version. Saving updates invalidates the permit cache for every holder. Deleting a custom role fails with `409` while one or more users hold it.

### Two-person access request queue

- **No one-person `PlatformAdmin`:** `RequireRequestQueue` refuses direct one-person `PlatformAdmin` grants; callers must file an access request and let another administrator approve it.
- **Validation:** `roleName` and non-blank `reason` are required; `target` is capped at 64 characters. Temporary requests (with `durationSeconds`) require a non-empty `target` and a duration up to 4 hours (`MaxJITSessionDurationSeconds`).
- **Decision checks:** Requesters cannot approve or decline their own request (enforced both in `CheckAccessDecision` and by the database `CHECK` constraint `access_requests_two_person_ck`). Only a `PlatformAdmin` can decide a `PlatformAdmin` request. Approvers must hold `auth:write` and every permission granted by the requested role. Only the requester can cancel a `PENDING` request.
- **State values:** `PENDING`, `APPROVED`, `DECLINED`, `CANCELLED`, `EXPIRED`. Only one `PENDING` request is allowed per `(tenant_id, requester_id, role_name, target)`. When `requestExpiryDays` is set, `expires_at` is populated when the request is filed and checked on decision.

### Guest extensions, bulk revoke, and timed undo

- **Preview vs apply:** `POST /api/v1/auth/jit/grants:preview` computes per-grant outcomes without mutating state. `POST /api/v1/auth/jit/grants:bulk-extend` requires `guestMaxLifetimeDays` to be set first and rejects `days > guestMaxLifetimeDays`.
- **Per-grant refusals:** A grant is skipped instead of extended if it is not active, already revoked, belongs to the actor calling extend, changed since preview, or if `newExpiresAt - createdAt` would exceed `guestMaxLifetimeDays`.
- **Timed undo:** Each applied extension batch receives a `batchId` and (when `undoWindowMinutes` is set) an `undoUntil` timestamp. Calling `:undo-extend` restores `previous_expires_at` for eligible grants in that batch, or returns `409` if nothing remains to undo.
- **Permanent revoke:** `:bulk-revoke` records `revoked_by` on `access_grants`; revoked grants are never reactivated.

### Ingress middleware `Allows()` helper

`RBACMiddleware.Allows(ctx, subject, resource, action)` (`src/infra/middleware/rbac.middleware.go`) checks a secondary permission for an already-authenticated `*authz.SubjectContext` via `authorizer.Check(...)`. It fails closed—returning `false` whenever the authorizer or subject is nil or the check returns an error. Downstream routers use it for conditional capabilities such as `audit:read-sensitive` on the audit trail.

## REST API endpoints

| Group | Method & path | Guard | Notes |
| --- | --- | --- | --- |
| **Auth & sessions** | `POST /api/v1/auth/token`, `GET /api/v1/auth/me`, `POST /api/v1/auth/revoke` (`*:*`), `POST /api/v1/auth/evaluate` | Public / `auth:read` / `*:*` | Token issuance, caller identity, session revoke (idempotent), policy check |
| **Custom roles** | `GET \| POST /api/v1/auth/roles` | `auth:read` / `auth:write` | `POST` idempotent; returns role matrix on `GET` |
| | `PATCH \| DELETE /api/v1/auth/roles/{name}` | `auth:write` | Idempotent; `If-Match` version required; returns `ETag` on `PATCH` |
| **Role bindings** | `GET \| POST \| DELETE /api/v1/auth/bindings`, `POST /api/v1/auth/bindings/claim`, `GET /api/v1/auth/bindings/{subject}` | `auth:write` / `auth:read` | Writes are idempotent |
| **Access requests & settings** | `GET \| POST /api/v1/auth/access-requests` | `auth:read` | `POST` idempotent; `GET` accepts `status` filter and cursor pagination |
| | `POST /api/v1/auth/access-requests/{id}/{approve\|decline\|cancel}` | `auth:read` (router); `auth:write` + two-person checks (service) | Idempotent; `If-Match` version required |
| | `GET /api/v1/auth/access-summary` | `auth:read` | Returns counts, `canApprove`, and tenant settings |
| | `PUT /api/v1/auth/access-settings` | `auth:write` | Idempotent; `If-Match` version required; returns `ETag` |
| **JIT & guest grants** | `GET \| POST /api/v1/auth/jit/grants`, `POST /api/v1/auth/jit/grants/{id}` (`*:*`) | `auth:read` / `*:*` | List/request grants and single grant revoke (idempotent) |
| | `GET /api/v1/auth/jit/guests` | `auth:write` | Cursor-paginated guest grant listing |
| | `POST /api/v1/auth/jit/grants:preview` | `auth:write` | Dry-run extension plan |
| | `POST /api/v1/auth/jit/grants:bulk-extend`, `...:bulk-revoke`, `...:undo-extend` | `auth:write` | All idempotent |
| **Policy governance** | `POST /api/v1/rbac/authorize`, `POST /api/v1/rbac/roles/validate-hierarchy`, `POST /api/v1/rbac/sidecar/evaluate`, `POST /api/v1/rbac/least-privilege/analyze`, `POST /api/v1/rbac/least-privilege/prune`, `POST /api/v1/rbac/ebpf/enforce`, `POST /api/v1/rbac/leases/evaluate`, `POST /api/v1/rbac/jobs/evaluate-drift`, `GET /api/v1/rbac/sessions/stream` | `auth:read` / `auth:write` / `infrastructure:execute` | Prune and eBPF enforce are idempotent |

## Database tables and Row-Level Security

| Migration | Table / change | Key constraints & RLS |
| --- | --- | --- |
| `20270101200000` | `role_based_access_control.rbac_roles` *(altered)* | Adds `tenant_id`, `display_name`, `description`, `version`; unique `(tenant_id, lower(display_name))`; `rbac_roles_custom_ck` separates built-in (`tenant_id IS NULL AND display_name IS NULL`) from custom roles; FORCE RLS allows `SELECT` on built-in rows and full tenant isolation via `app.current_tenant_id` |
| `20270101220000` | `role_based_access_control.access_grants` *(altered)* | Adds `revoked_by VARCHAR(128)` |
| `20270101220000` | `role_based_access_control.access_requests` | `status IN ('PENDING', 'APPROVED', 'DECLINED', 'CANCELLED', 'EXPIRED')`; non-blank reason; `duration_seconds > 0`; `access_requests_two_person_ck`; unique open request partial index; FORCE RLS on `app.current_tenant_id`; `SELECT, INSERT, UPDATE` granted to `svc_rbac` |
| `20270101220000` | `role_based_access_control.access_settings` | PK `(tenant_id)`; positive checks on `request_expiry_days`, `guest_max_lifetime_days`, `ending_soon_days`, `undo_window_minutes`; FORCE RLS |
| `20270101220000` | `role_based_access_control.access_grant_extensions` | PK `(batch_id, grant_id)` with FK to `access_grants(id)`; stores `previous_expires_at`, `new_expires_at`, `undo_until`, `undone_at`; FORCE RLS |

## Common mistakes & troubleshooting

- **Permission check says Denied:** Verify the **Roles** badges under **Your identity**, check your custom role assignments, or file an access request in **Access requests**.
- **Cannot approve your own request or extend your own grant:** Both actions are blocked by design. Ask another administrator who holds at least the target permissions.
- **Guest extension Save is disabled:** Set **Maximum guest lifetime (days)** under **Access requests → Settings** first, select at least one eligible active guest, and enter a positive day count within that limit.
- **Permission naming note (audit):** The custom role catalog includes `audit-logs:read` and `audit:read-sensitive`, whereas the `platform-audit-trail` router guards `/api/v1/audit/events`, `/summary`, and `/export` with `audit:read` and `/retention` with `audit:update`. Custom roles alone cannot grant `audit:read` or `audit:update` directly.
- **Portal Settings tab values do not apply to other users:** The **Settings** tab (**Time rules**, **Engine**, **Quota**) is browser-only; organization-wide access request and guest settings are edited in the **Settings** modal inside **Access requests**.

## Real Platform Portal screen

![Real Platform Portal screen for Access permissions](/screenshots/portal-role-based-access-control.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Live on the **Role-Based Access Control** screen: **Access requests** (two-person queue + server-backed **Access settings**), **Guest extensions** (preview, bulk extend, bulk revoke, timed undo), **Roles and permissions** (locked built-in roles + tenant custom roles), identity inspection, permission checks, JIT grants, hierarchy validation, and least-privilege analysis. Portal **Settings** tab preferences remain browser-only.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Company sign-in and account status](/docs/features/identity-integration)
- [Permanent activity log](/docs/features/platform-audit-trail)
