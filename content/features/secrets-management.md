---
title: "Safe storage for passwords and keys"
summary: "Register your team's encryption key, store write-only secrets, rotate values as new versions, and permanently revoke credentials when needed."
order: 17
updated: 2026-12-28
---

# Safe storage for passwords and keys

The **Secrets** screen (under **Security / Secrets**) stores sensitive passwords, tokens, and keys inside an encrypted vault so teams never have to pass credentials around in messages or plain text. Once saved, a secret's value is hidden permanently—you can only rotate it by saving a new version or revoke it completely.

## How the flow works

```mermaid
flowchart LR
    A["Set team encryption key once"] --> B["Save a new secret"]
    B --> C["Value hidden permanently"]
    C --> D["Save a new version to rotate"]
    C --> E["Revoke secret permanently"]
    D --> F["Apps receive latest active version"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → **Encryption key** → **Set key** *(first-time setup)* | **Key address** (your team's cloud key address used to lock secrets) | Establishes the dedicated protective key for your team before storing your first secret | A confirmation notice appears that the encryption key is set |
| 2 | **Console** tab → **New secret** → **Save** | **Name** (a clear logical path referenced by apps) and **Value** (the sensitive password or key) | Locks the credential away safely so it cannot be viewed in plain text again | The secret appears in the **Secrets** table at version 1 with state *Active*, and the value field clears immediately |
| 3 | **Console** tab → **Secrets** table → **Refresh** or **Load more** | No extra input needed | Lets you check every stored secret's **Name**, **Version**, **State** (*Active* or *Revoked*), and last **Changed** timestamp | Displays the latest list of secrets without ever exposing secret values |
| 4 | **Console** tab → **Secrets** table → **New value** → **Save version** | The replacement **Value** for that secret | Rotates a credential safely without losing version history | A new active version is stored and the version counter increments |
| 5 | **Console** tab → **Secrets** table → **Revoke** → **Revoke for good** | Confirmation that every version should stop working | Permanently disables a compromised or retired credential | The secret changes to *Revoked* and can no longer be edited or used |
| 6 | **Settings** tab → **Rotation** → **Rotation cadence (days)** | Recommended number of days between scheduled rotations | Helps your team agree on how often passwords and keys should be rotated | Saved in this browser as a team reminder |

### Steps 1 to 5 visual: Set your key, add secrets, and rotate safely

![Secrets Console with New secret form, Secrets table, and Encryption key setup](/screenshots/step-secrets-1-console.png)

Start at the bottom **Encryption key** card by entering your team's **Key address** and clicking **Set key**, then scroll up to **New secret** to enter a **Name** and **Value** and click **Save** so credentials are locked away and never shown in plain text again.

### Step 6 visual: Set a rotation reminder

![Secrets Settings tab showing Rotation cadence in days](/screenshots/step-secrets-2-settings.png)

On the **Settings** tab, look under **Rotation** and enter a **Rotation cadence (days)** target so everyone on your team agrees on how often to refresh stored passwords and keys. As the on-screen notice explains, this value is currently saved in this browser only and is not yet applied automatically by the platform.

## Common mistakes & troubleshooting

- **Trying to view or copy a saved secret value:** By design, once a secret is saved its value can never be displayed again. If you need a known value or suspect it was misplaced, click **New value** to store a fresh version and update any dependent tool.
- **Accidental revocation:** Clicking **Revoke for good** immediately stops every version of that secret and cannot be undone. Double-check the secret **Name** before confirming.
- **Saving the first secret fails:** Ensure a team owner has completed the **Encryption key** section first with a valid **Key address**.

## Real-world example

After a vendor support specialist left the company, the payments team needed to replace a shared gateway password quickly. Instead of sending the new password over chat, team lead Priya opened **Secrets**, clicked **New value** on the existing entry to store version 2, and verified the service stayed healthy on the updated version. She then used **Revoke for good** on a retired test credential so it could never be reused by mistake.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Attempt to store or rotate secret"] --> B{"Team encryption key set?"}
    B -->|"No"| C["Pause until owner sets key address"]
    C --> D["Owner configures encryption key"]
    D --> E["Save new secret version"]
    B -->|"Yes"| E
    E --> F["Value locked and hidden permanently"]
    F --> G{"Credential compromised or retired?"}
    G -->|"No"| H["Follow planned rotation cadence"]
    G -->|"Yes"| I["Confirm Revoke for good"]
    I --> J["All versions disabled permanently"]
```

## Frequently asked questions

**Can an administrator reveal a saved password if our team forgets it?**
No. By design, once a secret is saved its value is permanently hidden to everyone. If you need a known value, store a fresh one using **New value** and update the dependent system.

**What happens to the older version when I save a new value?**
The new entry becomes the latest active version while the version counter moves up so you have a clear history of rotations. If you want every version to stop working at once, use **Revoke for good**.

**Does changing the rotation cadence on the Settings tab automatically rotate passwords?**
No. The cadence is currently a browser-only reminder so your team agrees on a regular schedule. Someone still needs to store the replacement value when a rotation is due.

## Real Platform Portal screen

![Real Platform Portal screen for Safe storage for passwords and keys](/screenshots/portal-secrets-management.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready to use. Creating secrets, saving new versions, revoking secrets, and registering the team encryption key are live on the **Console** tab. The **Rotation cadence (days)** setting on the **Settings** tab is currently saved in your browser only.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Permanent activity log](/docs/features/platform-audit-trail)
- [Safety checks for software packages](/docs/features/image-security)
