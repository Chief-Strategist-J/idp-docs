---
title: "Code Home Connections"
summary: "Connect GitHub or another code host, register your repositories, review changes, run automated checks, and replay missed update notices."
order: 5
updated: 2027-01-01
---

# Code Home Connections

The **Source control** screen links the Platform Portal to the place where your team stores its work (such as GitHub or a private company code server). It uses a **vertical navigation rail** (`connector-tabs`) with six sections: **Overview & Connections**, **Repositories & Branches**, **Commits & Diff Inspector**, **CI/CD Actions Explorer**, **Local Git Console**, and **Webhooks & DLQ**.

In the main Platform Portal, **creating, editing, rotating credentials, exchanging OAuth codes, and revoking Git provider connections** happen centrally under **Infrastructure → Connectors → Git providers** (`SourceControlConnectionsPanel`). Inside **Source control → Overview & Connections**, you see a summary table of your **Git connections** and a **Manage Git connections in Connectors** button so the connection wizard is never duplicated.

If you just want to hook up GitHub quickly, use the **Connect GitHub** button in the top bar of the portal. For full provider setup—including choosing a stored secret or connecting another provider—open **Infrastructure → Connectors → Git providers**; standalone embeds of the Source Control view without a Connectors callback still render the full wizard inline under **Overview & Connections**.

## How the flow works

```mermaid
flowchart LR
    A["Sign in to portal"] --> B["Save access token in Secrets or use Connect GitHub"]
    B --> C["Verify and connect provider on Overview & Connections"]
    C --> D["Sync or register repository on Repositories & Branches"]
    D --> E["Inspect commits or run checks"]
    D --> F["Receive update notices"]
    F --> G{"Processed cleanly?"}
    G -->|"Yes"| H["History and checks update"]
    G -->|"No"| I["Saved in Webhooks & DLQ for replay"]
```

## Step-by-step guide

### Quick path: Connect GitHub from the top bar

1. Sign in to the Platform Portal.
2. Click **Connect GitHub** in the top bar.
3. Paste your **GitHub personal access token** into the box. It is saved safely in the Secrets area under the GitHub source control entry so you never have to re-enter it elsewhere.
4. Click **Connect**. The portal saves the token, verifies your connection, and updates the status message right inside the popup (for example, showing that your connection is active).

Click **Connect GitHub** in the top bar to open this compact popup, paste your **GitHub personal access token** into the box (use the eye icon to verify what you pasted), and click **Connect** (or **Retry connect** if a previous check failed). Saving the token here puts it straight into the protected Secrets area so you never have to paste it again elsewhere.

![Connect GitHub popup in the top bar showing the GitHub personal access token field and eye visibility toggle](/screenshots/step-quick-connect-github.png)

### Full path: Connect a provider and register a repository end to end

At the top of the **Source control** screen, a context bar lets you switch between **Connection / Org**, **Repository**, and **Branch**, with quick buttons to **Refresh active context** and **Copy deep link**. Below that, six summary cards jump straight to each tab: **Connections Health**, **Repositories**, **Branch Protection**, **Recent CI Pass Rate**, **Local Workspace**, and **Webhook DLQ**.

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Infrastructure → Connectors → Git providers** (inline on **Overview & Connections** in standalone embeds) → Choose **Secrets-Managed** or **GitHub OAuth** | A stored secret reference from **Secrets** (for Secrets-Managed) or a one-time GitHub sign-in code (for GitHub OAuth) | Passwords and tokens are never kept directly in your browser or typed raw into the connection form | The chosen onboarding form opens below |
| 2 | **Connectors → Git providers** → **Register connection** (Secrets-Managed) → optional **Repository address (optional)** + **Detect** | Any repository web address from your provider | Pre-fills the provider and host address automatically so you do not have to guess | The form displays the detected owner and repository name |
| 3 | **Connectors → Git providers** → Fill **Name**, **Provider**, **Sign-in method**, **Host address**, **Credential (stored secret)** (plus **CA bundle secret (optional)** for self-hosted servers) → **Verify and connect** | A friendly name, provider, sign-in method, host address (read-only for hosted providers), and a stored secret | Confirms the platform can reach your code host securely before saving the connection | The new connection appears under **Configured connections** with its live state |
| 4 | **Connectors → Git providers** → **GitHub OAuth** → **Generate CSRF state**, then fill **OAuth authorization code**, **Target secret path**, **GitHub API base URL**, and **Redirect URI (optional)** → **Exchange OAuth code** | The one-time authorization code returned by GitHub and the secret name where the exchanged access token should be stored | Exchanges the temporary code safely on the server and stores only a protected reference | The token is saved in **Secrets** and ready for a connection |
| 5 | **Connectors → Git providers** → **Configured connections** → click a connection name or **Edit** | Optional new **Connection name** or replacement **Rotate credential reference (optional)** | Lets you check scopes, view status notes, reload the latest version, rotate credentials, or permanently revoke a connection | Updates take effect immediately; revoking asks you to type the connection name to confirm |
| 6 | **Repositories & Branches** → **Sync from Org** | **Connection**, optional **Organization (optional)**, **Default branch policy**, and **Purposes to grant** | Discovers and imports multiple repositories at once from your organization | Opens a drawer listing discovered repositories; clicking **Sync repositories now** registers them |
| 7 | **Repositories & Branches** → **Register repository** | **Connection**, **Owner or organization**, **Repository name**, optional **Service ref (optional)**, **Branch policy**, **Protected branches**, and **Purposes** | Links one specific repository so deployments, commit reviews, and automated checks can use it | Clicking **Register** adds it to **Registered repositories** (use **Rescan remote** if a new repo is missing) |
| 8 | **Repositories & Branches** → **Branches**, **Branch protection matrix**, and **Git Reference compare** | **Base Git Reference** and **Head Git Reference** | Shows default and protected flags, required approvals, and what changed between two branches | Lists how many changes are ahead or behind; click a change to jump to **Commits & Diff Inspector** |
| 9 | **Commits & Diff Inspector** → Choose **Branch** (optional **Author filter**, **Path filter**, **Since (ISO)**, **Until (ISO)** → **Apply filters**) and click a commit | A branch name or filter values | Lets you inspect changed files, linked review requests, check runs, and switch between **Unified** and **Split** comparison views | Clicking **Trigger CI for this commit** sends the selected branch and version into the check explorer |
| 10 | **CI/CD Actions Explorer** → **Dispatch GitHub workflow** (or **Bind external CI pipeline** / **Trigger**) | **Workflow**, **Ref**, and optional inputs using **Key-Value Builder** or **KEY=VALUE Text** | Starts, reruns (**Rerun** / **Rerun failed**), or cancels automated check runs and shows progress, artifacts, and scrubbed logs | Live status refreshes every 10 seconds (use **Pause polling** or **Resume polling** anytime) |
| 11 | **Local Git Console** → **Clone repository** or **Enqueue local Git job** | **Operation**, **Branch** (or **Base branch** / **Head branch** for comparisons), and file details for saving a change | Runs isolated changes safely without touching protected branches directly | Queued jobs appear in **Execution jobs**; click **Logs** to follow progress every 5 seconds |
| 12 | **Webhooks & DLQ** → **Inspect** or **Replay** | The missed delivery row you want to inspect or reprocess | Recovers update notices that failed after retries without losing history | Clicking **Replay** sends that notice through processing again |

#### 1. Overview & Connections

In the main Platform Portal, **Overview & Connections** is the first item on the vertical rail and shows your active **Git connections** summary table alongside **Manage Git connections in Connectors**, which opens **Infrastructure → Connectors → Git providers** (`SourceControlConnectionsPanel`) where you run **Secrets-Managed** or **GitHub OAuth** setup, edit connections, rotate credential references, and revoke access. (In standalone views without a Connectors link, the full onboarding form still appears inline.)

![Source control Overview & Connections tab with the summary cards, Secrets-Managed and GitHub OAuth toggle, and Register connection form](/screenshots/step-scm-1-overview.png)

> Screenshot captured before the move to the vertical navigation rail and **Infrastructure → Connectors → Git providers**.

#### 2. Repositories & Branches

Switch to **Repositories & Branches** to click **Sync from Org** for a group import or **+ Register repository** to add a single project, using **Search repositories**, **Connection filter**, and **State filter** to narrow a busy list. Registering repositories here links them to deployments, change reviews, and automated checks across the portal.

![Source control Repositories & Branches tab showing Sync from Org, Register repository, search and filter controls, and the registered repositories table](/screenshots/step-scm-2-repos.png)

#### 3. Commits & Diff Inspector

Open **Commits & Diff Inspector** after picking a repository from the top bar to browse branches, recent changes, and side-by-side comparisons. Checking the exact changes here helps you verify what went into a version before you run checks or approve a release.

![Source control Commits & Diff Inspector tab prompting you to select or register a repository to inspect branches, commits, and changes](/screenshots/step-scm-3-commits.png)

#### 4. CI/CD Actions Explorer

Click **CI/CD Actions Explorer** (or the **Recent CI Pass Rate** summary card above) once a repository is selected to inspect automated check runs and kick off fresh ones. Reviewing pass rates here catches problems early before a broken change moves closer to customers.

![Source control CI/CD Actions Explorer tab highlighted beside the Recent CI Pass Rate summary card](/screenshots/step-scm-4-ci.png)

#### 5. Local Git Console

Use **Local Git Console** (also reachable from the **Local Workspace** summary card) after choosing a repository to open an isolated working copy and run safe change tasks. Working in this separate space lets you prepare updates without risking accidental edits to protected branches.

![Source control Local Git Console tab highlighted beside the Local Workspace summary card](/screenshots/step-scm-5-local.png)

#### 6. Webhooks & DLQ

Visit **Webhooks & DLQ** (or click the **Webhook DLQ** summary card) and press **Refresh DLQ** to check for any update notices that failed after retries. Look at the **Last error** column, fix the underlying issue, and replay the missed item so your check history stays accurate without losing events.

![Source control Webhooks & DLQ tab showing the failed delivery queue table and Refresh DLQ button](/screenshots/step-scm-6-webhooks.png)

Follow these steps in order when setting up a brand-new project:

1. **Connect your provider:** Sign in and either use **Connect GitHub** in the top bar or open **Overview & Connections** to add a **Secrets-Managed** connection or complete a **GitHub OAuth** exchange.
2. **Confirm the connection is healthy:** In **Configured connections**, check the **State** column and **Verified** date. Use the side panel (**Edit**) if you need to rotate the stored credential or check its status reason.
3. **Register your repository:** Switch to **Repositories & Branches**. Click **Sync from Org** to import a group of repositories, or **Register repository** to add a single one. Pick the **Branch policy**, list any **Protected branches**, and check the **Purposes** you want to allow.
4. **Verify branch rules and recent work:** Select your repository to check its **Branches** and **Branch protection matrix**, then use **Open in Commits** to confirm you can browse recent changes or **Open in Actions** to view and start automated checks.
5. **Keep update notices healthy:** Periodically check the **Webhook DLQ** summary card at the top. If it shows any failed deliveries, open **Webhooks & DLQ**, click **Inspect** to read the error detail, fix the cause, and click **Replay**.
6. **Maintain webhook security:** When rotating keys for a repository, return to **Repositories & Branches**, click **Rotate secret**, and confirm. The platform creates a new secret, updates the provider, and keeps the old one briefly during the overlap window so nothing breaks mid-switch.

## Real-world example

When a new mobile-payments squad joins the portal, their team lead uses Connect GitHub in the top bar to store the access token safely in Secrets, then opens Repositories & Branches and runs Sync from Org to import all six repositories in minutes. A few days later, a short network hiccup interrupts two update notices, leaving recent check results missing. She opens Webhooks & DLQ, checks the Last error column, clicks Replay on both rows, and watches the check history catch up without losing any record.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Connect provider or receive update notice"] --> B{"Connection verified and active?"}
    B -->|"No"| C["Update or rotate stored secret and verify again"]
    C --> B
    B -->|"Yes"| D["Update notice arrives for repository"]
    D --> E{"Processed cleanly?"}
    E -->|"Yes"| F["Commit history and check runs stay up to date"]
    E -->|"No"| G["Saved in Webhooks & DLQ queue"]
    G --> H["Open Inspect, fix Last error cause, and click Replay"]
```

## Frequently asked questions

**Are our GitHub access tokens saved inside the web browser?**
No. Tokens entered through Connect GitHub or exchanged through GitHub OAuth are stored in Secrets Management, and the portal only keeps a protected reference to use them safely.

**Can someone accidentally push unfinished work straight to a protected branch?**
No. The Local Git Console blocks direct writes to protected branches on purpose, so teammates create a working branch first and keep production branches clean.

**Do missed update notices disappear forever after a temporary outage?**
No. Failed deliveries wait inside Webhooks & DLQ after retries so someone can inspect the error reason, fix the underlying problem, and replay them safely.

## Common mistakes & troubleshooting

- **Saved GitHub token cannot be resolved:** If **Connect GitHub** tells you the saved token could not be resolved for your tenant, enter a fresh GitHub personal access token in the popup and click **Connect** to save a new version. If it still fails, ask your platform administrator to check the secrets encryption setup.
- **Cannot write directly to a protected branch:** In the **Local Git Console**, saving or pushing changes straight to a protected branch is blocked on purpose. Check **Create branch if missing** under the checkout operation to create a working branch first, then make your change there.
- **Missing repositories when registering:** If a newly created repository does not show up under **Owner or organization** or **Repository name**, click **Rescan remote** inside the **Register repository** dialog. Also check the **Connection filter** and **State filter** on the main list.
- **Stale connection or repository edits:** If another teammate saved a change while you had a panel open, click **Reload latest connection** or **Reload latest repository** from the alert banner and reapply your edit.

## Real Platform Portal screen

![Real Platform Portal screen for Code Home Connections](/screenshots/portal-source-control-integration.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

**Ready to use** — Vertical-rail **Source control** console (six sections) paired with centralized **Infrastructure → Connectors → Git providers** management (`SourceControlConnectionsPanel`), quick GitHub setup, repository sync and registration, branch protection views, commit and diff inspection, workflow exploration, isolated local Git jobs, secret rotation, and webhook dead-letter replay are active.

## Related guides

- [Security model overview](/docs/guides/security-model)
- [Secrets management](/docs/features/secrets-management)
- [Release Coordinator](/docs/features/deployment-orchestrator)
- [Keeping Live Systems in Sync](/docs/features/gitops-reconciliation)
- [Platform audit trail](/docs/features/platform-audit-trail)
