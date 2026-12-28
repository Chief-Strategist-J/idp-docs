---
title: "Access permissions"
summary: "Sign in to inspect your identity, test whether a role allows an action, request or revoke temporary access grants, and validate least privilege."
order: 15
updated: 2026-12-28
---

# Access permissions

The **Role-Based Access Control** screen (under **Security / Role-Based Access Control**) is where you check who is allowed to perform each action across the platform. On this screen you can confirm your signed-in identity and roles, test a specific permission request, ask for or revoke short-term elevated access during urgent work, and check role hierarchy and least-privilege findings.

## How the flow works

```mermaid
flowchart LR
    A["Sign in to portal"] --> B["Confirm identity and roles"]
    B --> C["Check a permission"]
    C --> D{"Allowed?"}
    D -->|"Yes"| E["Proceed with action"]
    D -->|"No"| F["Request temporary grant"]
    F --> G["Use elevated access briefly"]
    G --> H["Revoke when finished"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → **Sign in** → **Issue token** *(if not signed in)* | **Subject ID**, **Tenant ID**, and **Role** (*Developer*, *PlatformAdmin*, or *Viewer*), or sign in with your company provider button | Establishes your active identity and tells the portal which organization and role to check | Your session starts and switches to **Your identity** showing your Subject ID, Tenant ID, and assigned Roles |
| 2 | **Console** tab → **Check a permission** → **Check** | **Resource** (*Service catalog*, *Infrastructure*, or *Everything*) and **Action** (*Read*, *Write*, or *Admin*) | Confirms in advance whether your current role can safely perform a task | A **Granted** or **Denied** banner appears along with the reason |
| 3 | **Console** tab → **Temporary access and governance** → **Request temporary grant** | Active signed-in session | Provides time-limited elevated access for urgent troubleshooting without making permanent permission changes | A new grant appears in the table showing its **Role**, **Namespace**, and **Status** |
| 4 | **Console** tab → **Temporary access and governance** → **Revoke** | The active grant row you no longer need | Removes temporary elevated privileges immediately once urgent work finishes | A confirmation prompt appears; after confirming, the grant is revoked |
| 5 | **Console** tab → **Temporary access and governance** → **Validate role hierarchy** / **Analyze least privilege** | Active signed-in session | Checks that role inheritance has no conflicting loops and spots unused or overly broad permissions | Displays whether the role hierarchy is valid and how many least-privilege findings were detected |
| 6 | **Settings** tab → **Time rules**, **Engine**, and **Quota** | **Access window start hour (Coordinated Universal Time)** (default 0), **Access window end hour (Coordinated Universal Time)** (default 24), **Policy decision timeout (milliseconds)** (default 250), and **Development and staging quota** (default 100) | Documents permitted access hours, how fast decisions must respond before safely denying access, and non-production resource limits | Saved in this browser as reference preferences |
| 7 | **History** tab | Active signed-in session | Lets you verify live **You** (current identity) and **Temporary grants** records | Shows the latest data directly from the platform |

## Common mistakes & troubleshooting

- **Permission check says Denied:** Verify the **Roles** badges under **Your identity**. If you only hold *Viewer* or *Developer* access, request a temporary grant or ask an administrator to assign the required role.
- **No temporary grant table appears:** The grants table stays hidden until at least one grant exists. Click **Request temporary grant** (or check the **History** tab) to confirm active grants.
- **Changes to access window or timeout settings do not take effect for other users:** Values in the **Settings** tab are currently saved in your browser only. Contact your platform administrator to enforce organization-wide changes.

## Real-world example

During an evening checkout slowdown, on-call engineer Maya opened **Role-Based Access Control** and checked whether her standard Developer role could perform an administrative recovery task. The screen showed Denied with a clear reason, so she clicked **Request temporary grant** to borrow elevated access for that specific namespace without asking anyone for a permanent promotion. Once the slowdown was cleared, she clicked **Revoke** to close the grant right away, and the next morning her manager ran **Analyze least privilege** to confirm no extra permissions lingered.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Submit permission check"] --> B{"Allowed under current role?"}
    B -->|"Yes"| C["Proceed with task"]
    B -->|"No"| D{"Urgent short-term work?"}
    D -->|"No"| E["Ask admin for permanent role review"]
    D -->|"Yes"| F["Request temporary grant"]
    F --> G{"Grant approved and active?"}
    G -->|"Yes"| H["Complete urgent task"]
    H --> I["Revoke temporary grant"]
    G -->|"No"| J["Escalate to platform administrator"]
```

## Frequently asked questions

**Why does the platform prefer temporary grants over permanent roles?**
Permanent elevated access stays active even when nobody needs it, increasing the risk of accidental changes. Temporary grants give teammates just enough time to resolve an urgent issue and can be revoked immediately afterward.

**What happens if a role hierarchy check or least-privilege review finds an issue?**
A finding flags overlapping or overly broad permissions so your administrator can tidy up role assignments before they create confusion or compliance gaps. It does not lock you out of your current screen.

**If I adjust the access window or quota on the Settings tab, does it apply to the whole company?**
No. Those values are currently stored in your browser as reference preferences only. Contact your platform administrator to apply organization-wide rule changes.

## Real Platform Portal screen

![Real Platform Portal screen for Access permissions](/screenshots/portal-role-based-access-control.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready to use. Identity inspection, permission checks, temporary access grants, role hierarchy validation, and least-privilege analysis are live on the **Console** tab. Settings values on the **Settings** tab are currently stored in your browser only.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Company sign-in and account status](/docs/features/identity-integration)
- [Permanent activity log](/docs/features/platform-audit-trail)
