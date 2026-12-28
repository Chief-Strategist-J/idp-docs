---
title: "Company sign-in and account status"
summary: "Connect company sign-in providers, map directory groups to platform roles, review active sessions, issue delegated tokens, and inspect identity audit events."
order: 16
updated: 2026-12-28
---

# Company sign-in and account status

The **Identity** screen (under **Security / Identity**) links the platform to your company's sign-in system so people, automated pipelines, and workloads all use short-lived, properly scoped identities. You can register sign-in providers, map directory groups to platform roles, approve pending user accounts, force extra verification or end active sessions, exchange short-lived delegated tokens, and review identity audit records.

## How the flow works

```mermaid
flowchart LR
    A["Register sign-in issuer"] --> B["Map directory group to role"]
    B --> C["Approve mapping and pending users"]
    C --> D["Sync directory with reconciliation"]
    D --> E["Manage sessions or delegated tokens"]
    E --> F["Review identity Audit tab"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → top summary bar → **Trigger reconciliation** or **Refresh** | Signed-in session | Syncs users, groups, and status updates from your external directory and refreshes counts for **Issuers**, **Users**, **Sessions**, and **Mappings** | A confirmation notice appears and all lists update with current data |
| 2 | **Console** tab → **Issuers & Mappings** tab → **Register OpenID Connect issuer** → **Register issuer** | **Issuer URL**, **Client ID**, optional **JSON Web Key Set URI**, plus switches for **Multi-factor authentication required in production** and **External party** | Trusts your company's sign-in provider and enforces strong verification rules for production access | The issuer is added to the **OpenID Connect issuers** table |
| 3 | **Console** tab → **Issuers & Mappings** tab → **Create group-to-role mapping** → **Create mapping** | **Group ID**, **Role name**, and **Scope** (tenant or namespace boundary) | Automatically gives members of a company group the right platform role without manual account editing | The mapping appears in **Group role mappings** ready for approval |
| 4 | **Console** tab → **Issuers & Mappings** tab → **Group role mappings** → **Approve** or **Revoke** | Mapping row to activate or remove | Enforces review before new role access takes effect and lets you remove access cleanly | Approved mappings become active; **Revoke** asks for confirmation before removing access |
| 5 | **Console** tab → **SCIM & WIF** tab → users table → **Approve** | Any user listed with *PENDING_APPROVAL* status | Keeps newly synced directory users from gaining access until verified | The user moves to active status |
| 6 | **Console** tab → **SCIM & WIF** tab → sessions table → **Step-up verification** or **Revoke** | Active session row | Demands fresh strong authentication for sensitive tasks, or cuts off a session immediately if a device or account is at risk | Step-up verification is recorded, or the revoked user must sign in again |
| 7 | **Console** tab → **SCIM & WIF** tab → **Delegated token exchange (Workload Identity Federation)** → **Exchange token** | **Session ID**, **Agent ID**, **Delegating subject**, **Target audience**, and **Time to Live (seconds)** (30 to 3600) | Issues a short-lived, single-purpose pass so an approved automation agent can act briefly on someone's behalf | A notice confirms the issued token type, target audience, and expiry time |
| 8 | **Console** tab → **Audit** tab | No extra input needed | Lets reviewers verify who changed issuers, approved mappings, stepped up sessions, or revoked access | Displays recent identity audit events with actor, target, detail, and timestamp |
| 9 | **Settings** tab → **Tokens**, **Sessions**, and **Sync** | **User token lifetime (seconds)** (900), **Continuous Integration token lifetime (seconds)** (3600), **Session idle timeout (seconds)** (1800), **Maximum session duration (seconds)** (28800), **Step-up verification window (seconds)** (300), **Directory synchronization interval (seconds)** (300), and **Maximum delegation hops** (1) | Records target lifetimes and sync cadence for human and automated identities | Saved in this browser as reference preferences |

### Steps 1 to 4 visual: Register sign-in providers and role mappings

![Identity Console Issuers and Mappings tab showing provider registration and group-to-role mapping forms](/screenshots/step-identity-1-issuers.png)

Use the top summary bar to click **Trigger reconciliation** or **Refresh**, then enter your company sign-in details on the left (**Issuer URL**, **Client ID**, and multi-factor requirement) and link company groups to roles on the right (**Group ID**, **Role name**, and **Scope**).

### Steps 5 to 7 visual: Review synced users, active sessions, and delegated passes

![Identity Console SCIM and WIF tab showing synced users, active sessions, and delegated token exchange](/screenshots/step-identity-2-scim.png)

On this tab, review newly synced people waiting for approval, check active sessions if you ever need to require extra verification or revoke access immediately, and scroll slightly down to issue short-lived delegated passes for approved automation.

### Step 9 visual: Token and session lifetime preferences

![Identity Settings tab showing Tokens and Sessions timeout options](/screenshots/step-identity-4-settings.png)

Check the **Tokens** and **Sessions** cards on the **Settings** tab to confirm how long user passes, automation passes, and idle sessions should stay active before asking people to sign in again. As the notice indicates, these settings are currently saved in this browser only while shared server settings are still being connected.

## Common mistakes & troubleshooting

- **Users synced from the directory still cannot act:** Open the **SCIM & WIF** tab and check whether the user is marked *PENDING_APPROVAL*. Click **Approve**, and confirm their group has an approved entry in **Group role mappings**.
- **Delegated token exchange is rejected:** Double-check that the **Session ID** is currently active (not revoked or expired) and that **Time to Live (seconds)** is between 30 and 3600.
- **No data loads on the Console tab:** Make sure you are signed in; signed-out visitors only see the sign-in prompt and cannot browse directory records.

## Real-world example

When three new analysts joined the billing team, their accounts synced automatically from the company directory but could not open any platform screens yet. Security reviewer Sam opened **Identity**, triggered reconciliation, approved each pending user account on the **SCIM & WIF** tab, and approved the group-to-role mapping for their department. Later that quarter, Sam pulled the **Audit** tab to show auditors exactly who approved those accounts and when—without digging through email threads.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Directory syncs user or group"] --> B{"Mapping and user approved?"}
    B -->|"No"| C["Hold in pending approval state"]
    C --> D["Reviewer verifies request"]
    D -->|"Approved"| E["Access becomes active"]
    D -->|"Rejected"| F["Keep access blocked and record event"]
    B -->|"Yes"| G{"Sensitive action or risky session?"}
    G -->|"No"| E
    G -->|"Step-up needed"| H["Require fresh strong verification"]
    G -->|"Account at risk"| I["Revoke active session immediately"]
    H --> J["Record outcome in Audit tab"]
    I --> J
```

## Frequently asked questions

**Why can a newly hired teammate not sign in right after their company account is created?**
New accounts synced from your directory pause in pending approval until a reviewer confirms them. Both the user account and their group-to-role mapping must be approved before access turns on.

**What is the difference between Step-up verification and Revoke on an active session?**
Step-up verification asks the signed-in person to re-confirm their identity with stronger authentication before continuing a sensitive task. Revoke cuts off the session completely and forces them to sign in again from scratch.

**Why do delegated passes for automation expire in under an hour?**
Short lifetimes limit the damage if an automated task malfunctions or finishes early. Setting a brief window ensures automation only acts for the exact task and time frame someone approved.

## Real Platform Portal screen

![Real Platform Portal screen for Company sign-in and account status](/screenshots/portal-identity-integration.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready to use. Issuer registration, group-to-role mapping approvals, user approval, session step-up and revocation, delegated token exchange, and identity audit viewing are live on the **Console** tab. You can also inspect **Providers**, **Issuers**, **Sessions**, and **Audit log** on the **History** tab. Values on the **Settings** tab are stored in your browser only.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Access permissions](/docs/features/role-based-access-control)
- [Permanent activity log](/docs/features/platform-audit-trail)
