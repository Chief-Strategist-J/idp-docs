---
title: "One-Click Resource Setup"
summary: "Connect cloud accounts via Connectors, provision hardened clusters and workload identity bindings, run priority voting rounds, check security posture, and spot orphaned resources."
order: 11
updated: 2027-01-01
---

# One-Click Resource Setup

Open **Self-service** under **Developer Experience** in the left menu—or click **Connect Infra** in the top bar and choose **Open Self-service provisioning**—to set up cloud clusters and supporting cloud resources without waiting on manual tickets. On this screen you save your Google Cloud connection securely (credentials are write-only and never shown again), launch hardened Google Kubernetes Engine clusters, bind workload identities with ownership and cost-center tracking, verify compliance posture, and spot leftover cloud resources that are no longer tied to active apps.

## How the flow works

```mermaid
flowchart LR
    A["Save Google Cloud connection"] --> B["Provision cluster or identity binding"]
    B --> C["Credentials stored safely in vault"]
    C --> D["Validate cluster posture"]
    D --> E{"Compliant?"}
    E -->|"Yes"| F["Ready for workloads"]
    E -->|"No"| G["Review drift count and fix"]
    F --> H["Reconcile ledger for orphaned items"]
```

## Step-by-step guide

Use the **Console** tab (or the quick **Connect Infra** menu in the top bar for cloud connection checks) to configure and provision resources. The **Settings** tab shows approval timing defaults, **History** shows live clusters, and **Create & Run** provides guided walkthroughs.

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Top bar → Connect Infra** (optional quick check) | Choose the **Google (GCP)**, **AWS**, or **ArgoCD** tab. | Lets you quickly save or check your Google Cloud connection and see whether GitOps synchronization is answering. (Amazon Web Services connection setup is not yet available from this quick menu.) | Shows a green **Connected** badge for Google Cloud once configured, or links straight to **Self-service**. |
| 2 | **Self-service → Console → Google Cloud Platform connection** | In the main portal, displays a status banner linking to **Connectors** (**Manage cloud connections in Connectors**). When rendered standalone without a Connectors link, shows the inline **GCP Project ID**, **Container API base URL**, write-only **GCP credential**, **Poll interval (seconds)**, and **Operation timeout (seconds)** form (**Save GCP connection** / **Update GCP connection**). | Required before you can provision clusters. Credentials are stored centrally in Secrets Management and never returned. | The banner shows the connected project ID (green) or prompts you to configure credentials in **Connectors** (orange). |
| 3 | **Self-service → Console → Provision hardened Google Kubernetes Engine cluster** → **Provision cluster** *(also reachable from deploy forms via **Create new cluster (Google Cloud)**; includes **Manage existing clusters in Clusters & Docker** button)* | **Cluster ID**, **Project ID**, **Location** (defaults to us-central1), **Release channel** (Rapid, Regular, or Stable), **Etcd Key Management Service key**, and toggles for **Private nodes & endpoint** (on by default) and **Backup for Google Kubernetes Engine** (on by default). | Creates a security-hardened cluster with private networking, encrypted secrets storage, and scheduled backups turned on from day one. | The new cluster appears in the **Clusters** table with its status (such as Provisioning, Ready, Degraded, Non-compliant, or Failed) and posture badge. Note that deployments currently target the platform's own cluster only—other registered or connected clusters cannot be deployed to yet. |
| 4 | **Self-service → Console → Provision Workload Identity binding** → **Provision cloud resource** | **Google Service Account email**, **Kubernetes Service Account name**, **Namespace**, **Workload name**, **Owner**, and **Cost center**. | Connects an app inside a cluster to the right cloud permissions while tagging who owns it and which cost center pays for it—no static key files required. | Generates and displays the cloud resource setup manifest along with its unique resource ID. |
| 5 | **Self-service → Console → Clusters** table → **Validate posture** | Click **Validate posture** on any cluster row (use **Refresh** to reload). | Checks whether the live cluster still meets required security controls and flags any configuration drift. | A posture banner displays Compliant or Non-compliant, how many checks passed, and the drift count. |
| 6 | **Self-service → Console → Reconcile cloud resource ledger** → **Reconcile ledger** | **Active workload IDs (comma-separated)**. | Compares every managed cloud resource against currently active workloads so forgotten resources can be spotted and cleaned up. | Three summary cards show **Managed**, **Active**, and **Orphaned** counts—marked **Clean** or **Needs cleanup**. |
| 7 | **Settings** tab (1 setting) | **Approval timeout** — maximum time a provisioning request stays pending before expiring. | Prevents stale requests from sitting open indefinitely waiting for sign-off. | Currently saved in your browser only while shared server settings are being connected. |

### Step 1 visual: Quick-connect your cloud from the top bar

![Top-bar Connect Infra popover open to the Google GCP tab](/screenshots/step-quick-connect-infra.png)

Click **Connect Infra** in the top bar from any screen to open this quick panel, switch between **Google (GCP)**, **AWS**, and **ArgoCD**, enter your Google Cloud project details and write-only credential, and click **Open Self-service provisioning** when you are ready to launch resources.

## Cloud session bridge

Self-service resolves saved cloud provider sessions through `NewSelfServiceCloudSessionBridge` (`src/app/bridges/self_service__cloudconnection.bridge.go`, wired in `src/app/compose.go`). It lazily reads the `InfrastructureAsCodeModule` and maps `CloudSession(ctx, tenantID, connectionID)` into `Provider`, `ProjectID`, `Region`, `Token`, `AccessKeyID`, and `SecretAccessKey`. If the cloud-connections module is unavailable, calls fail with a downstream-unavailable error.

## Priority voting

Below the **Clusters** table, the **Priority voting** section (`VotingPanel` in `self-service-provisioning.voting.view.tsx`) lets teams allocate a limited vote budget across competing proposals before a deadline.

- **Create a round:** Click **New voting round**, enter **Round title**, **Votes per person**, **Most votes on one idea** (`1 <= maxVotesPerItem <= votesPerPerson`), a future **Voting closes** timestamp, and one or more ideas (**Idea N**, optional **Details**), then click **Create round**.
- **Cast or take back votes:** While open, each round card shows your remaining budget (`Your votes · X of Y in hand`) and `myVotes of maxVotesPerItem` per idea. Click **Vote** to place a vote, or click one of the filled dot buttons to take a vote back. Once `closesAt` passes, voting locks and each idea displays its `totalVotes total` badge.
- **REST API endpoints:**
  - `GET /api/v1/voting-rounds` (`infrastructure:read`) — lists tenant rounds with the caller's `myVotes` (and `totalVotes` once closed).
  - `POST /api/v1/voting-rounds` (`infrastructure:write`, `Idempotency-Key` required) — creates a round (`201 Created`).
  - `POST /api/v1/voting-rounds/{roundId}/items/{itemId}/votes` (`infrastructure:read`, `Idempotency-Key` required) — adds 1 vote.
  - `DELETE /api/v1/voting-rounds/{roundId}/items/{itemId}/votes` (`infrastructure:read`) — removes 1 vote.
- **Domain rules:** Rule violations return `409 Conflict` when voting after close, taking back when you have zero votes on an idea, exceeding `maxVotesPerItem` on one idea, or exceeding `votesPerPerson` overall.
- **Database schema & RLS** (`20270101210000_create_priority_voting.up.sql`): `self_service_provisioning.voting_rounds`, `self_service_provisioning.voting_items`, and `self_service_provisioning.votes`. All three enable `FORCE ROW LEVEL SECURITY` (`tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')`) and revoke access from `PUBLIC`. `svc_self_service_provisioning` has `SELECT, INSERT` on rounds and items, and `SELECT, INSERT, UPDATE, DELETE` on votes.

## Choice lists (backend-only)

Tenant-managed dropdown option lists are implemented in the backend API and database, **with no portal UI screen or dropdown editor wired yet**.

- **REST API endpoints:**
  - `GET /api/v1/choice-lists` (`infrastructure:read`) — cursor-paginated list of tenant choice lists.
  - `PUT /api/v1/choice-lists/{key}` (`infrastructure:write`, `Idempotency-Key` required, optional `If-Match` version header) — creates or replaces a list's values.
- **Database schema & RLS** (`20270101130000_create_choice_lists.up.sql`): `self_service_provisioning.choice_lists` with PK `(tenant_id, list_key)`, `list_key ~ '^[A-Za-z0-9._:-]+$'`, `list_values JSONB` (`jsonb_typeof = 'array'`), `version BIGINT > 0`, `FORCE ROW LEVEL SECURITY` scoped by `app.current_tenant_id`, and `SELECT, INSERT, UPDATE` granted to `svc_self_service_provisioning`.
- **Validation rules:** `values` must be a non-null JSON array of unique, non-empty, trimmed strings containing no NUL bytes.

## Real-world example

A new product squad needs a hardened cluster for a document-search service without waiting days on manual infrastructure tickets. Their lead saves the team's Google Cloud connection through Self-service, launches a cluster with private networking and automatic backups enabled from the start, and binds a Workload Identity tagged with the team's owner and cost center. At the end of the quarter, she runs Reconcile ledger to spot two orphaned cloud resources from retired experiments and cleans them up before the next bill closes.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Open Self-service Console"] --> B{"Valid Google Cloud connection saved?"}
    B -->|"No"| C["Complete all five fields and click Save GCP connection"]
    C --> A
    B -->|"Yes"| D["Provision hardened cluster or Workload Identity"]
    D --> E["Click Validate posture on cluster row"]
    E --> F{"Posture compliant?"}
    F -->|"Yes"| G["Ready for workloads"]
    F -->|"No"| H["Non-compliant or Degraded — review drift count and fix"]
    G --> I["Run Reconcile ledger to spot Orphaned items"]
```

## Frequently asked questions

**Why does the credential field look empty when I come back to the form later?**
For security, the credential is write-only and stored directly inside Secrets Management. The portal never displays it again; you only need to re-enter it when updating the connection.

**Why does Workload Identity ask for an Owner and Cost center?**
Tagging ownership and billing up front makes it clear who maintains each cloud permission and which budget covers it—avoiding mystery charges months later.

**Can we deploy apps directly to a newly provisioned or connected Google Cloud cluster?**
Not yet. The platform marks its own built-in cluster separately from other registered clusters, and the **Cluster** picker on deploy forms only offers the platform's own cluster (preselected automatically). Requests targeting any other cluster ID are rejected until connected-cluster deployment is enabled.

**Can we set up Amazon Web Services from the quick Connect Infra popover?**
Not yet. The quick popover currently handles Google Cloud setup only; use Connectors under Infrastructure to set up federated Amazon Web Services or Microsoft Azure connections.

## Common mistakes & troubleshooting

- **Newly registered cluster missing from the deploy Cluster dropdown:** Deploy forms only allow selecting the platform's own cluster right now. Other registered or connected clusters appear in the **Clusters** table for management and posture checks, but cannot be deployed to yet.
- **Cluster provisioning blocked before saving a connection:** You must save a valid **Google Cloud Platform connection** first. If you see an orange warning banner, fill in all five fields—including positive whole numbers for **Poll interval (seconds)** and **Operation timeout (seconds)**—and click **Save GCP connection**.
- **Credential field appears empty when revisiting the form:** That is intentional for security. The **GCP credential** is write-only and stored safely in Secrets Management; re-enter it only when updating the connection.
- **Need to connect Amazon Web Services from Connect Infra:** The quick **Connect Infra** popover currently supports persisting Google Cloud settings only and shows a notice for Amazon Web Services. Use **Connectors** under **Infrastructure** for federated Amazon Web Services and Microsoft Azure connections.

## Real Platform Portal screen

![Real Platform Portal screen for One-Click Resource Setup](/screenshots/portal-self-service-provisioning.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

**Ready to use** — Centralized **Connectors** linking (via the cloud session bridge), hardened cluster provisioning, posture validation, Workload Identity bindings, resource manifest generation, orphaned-resource ledger reconciliation, and **Priority voting** are active. **Choice lists** (`/api/v1/choice-lists`) are **backend-only** today (no portal UI). Values in the **Settings** tab are currently stored in your browser only.

## Related guides

- [Quick start guide](/docs/guides/quick-start)
- [Shared Cloud Blueprints](/docs/features/infrastructure-as-code)
- [Secrets management](/docs/features/secrets-management)
- [Environment Lifecycle](/docs/features/environment-management)
