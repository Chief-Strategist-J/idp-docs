---
title: "Release Coordinator"
summary: "Launch a service from source code or an existing image, follow the 4-stage build and rollout pipeline, inspect logs, and redeploy or roll back past releases."
order: 1
updated: 2027-01-01
---

# Release Coordinator

The **Deployments** screen turns your code or pre-built application package into a live running service. In one place, you pick the source revision, choose how it should be built, select where and how it should roll out, and then follow its live 4-stage progress from start to finish. You can also browse every past deployment, redeploy a proven version, or roll back to the previous good release.

## How the flow works

```mermaid
flowchart TD
    A["Check Requirements & settings"] --> B["1. Source & Service: pick repository, branch, commit, and service"]
    B --> C["2. Build & Artifact: choose build mode"]
    C --> D["3. Target & Rollout: pick service, environment, port, cluster, and strategy plan"]
    D --> E["Click Deploy service"]
    E --> F["Build & Run Process tracks 4 stages"]
    F --> G{"All stages passed?"}
    G -->|"Yes"| H["Service live — View in Kubernetes or open endpoint"]
    G -->|"No"| I["Inspect Everything to fix and Build logs"]
    H --> J["Run History: deploy again or roll back"]
```

## Step-by-step guide

The screen is organized into three main tabs: **Deploy**, **Build & Run Process**, and **Run History**. Below those tabs is a separate **Application deployments** section for teams managing multi-environment application records, pending approvals, and change approval **Decision records**.

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Deploy** → **Requirements & settings** | Review any item marked **Needs attention**; click **Show details** to edit editable settings (such as **Keep built images**) and click **Save** | Confirms critical platform prerequisites are ready before you spend time waiting on a build; **Keep built images** keeps built images on the build host if you plan to send them to your own server | The banner switches to green when all critical items are ready; **Keep built images** overrides the platform default per tenant (**Keep** or **Remove**) |
| 2 | **Deploy** → **1. Source & Service** → **Repository**, **Branch**, **Commit** | A repository already registered under **Source control**, the branch you want to release, and the exact commit | Pins the release to an exact version of your code so every running service is traceable | Selecting a branch picks its latest commit automatically; choosing a commit scans it for deployable services |
| 3 | **Deploy** → **1. Source & Service** → **Search services** cards & **Dockerfile details** | Select one deployable service card (detected from a Compose file or build recipe) | Tells the platform which application inside the repository to build and reveals its exposed port | If only one buildable service exists, it is selected for you; **Service** and **Port** may auto-fill |
| 4 | **Deploy** → **2. Build & Artifact** → **Build mode** | Choose **Server build**, **CI build** (marked premium when applicable), or **Local** | Decides whether the platform builds for you, your repository's own automation builds it, or you supply a package you already built | If you pick **Local**, two extra fields appear below |
| 5 | **Deploy** → **2. Build & Artifact** → **Image repository** & **Image digest** (Local builds only) | The registry location and unique image fingerprint | Guarantees the exact image you built is what gets deployed | Not shown for server or CI builds because the platform produces and tracks the image automatically |
| 6 | **Deploy** → **3. Target & Rollout** → **Service** | Pick an existing service or choose **+ Create new service** | Links this deployment to its owner, history, and rollback records | Selecting **+ Create new service** opens a quick creation dialog without leaving the page |
| 7 | **Deploy** → **3. Target & Rollout** → **Environment** | Pick an environment or choose **+ Create new environment** | Sets where the service will run (such as test or production) and assigns its hosting area | Selecting **+ Create new environment** opens a quick creation dialog |
| 8 | **Deploy** → **3. Target & Rollout** → **Port** | A port number between 1 and 65535 | Tells the platform which port your application listens on | Often filled in automatically when detected from your build recipe |
| 9 | **Deploy** → **3. Target & Rollout** → **Cluster** | Automatically preselected to the platform's own cluster (also includes **Create new cluster (Google Cloud)**) | Shows where the deployment will run; other connected clusters cannot be deployed to yet and are rejected by the platform | Targets the platform's own cluster for this deployment |
| 10 | **Deploy** → **3. Target & Rollout** → **Strategy plan** (and read-only **Replicas**) | Optional saved rollout plan, or choose **+ Create new strategy plan** | Controls how traffic moves (for example, gradually) and how many copies run | When a plan is chosen, **Replicas** appears automatically as a read-only number from that plan |
| 11 | **Deploy** → Click **Deploy service** | All required fields completed and signed-in session active | Starts the coordinated deployment and saves your progress at every step | Switches you to **Build & Run Process** and tracks the active run automatically |
| 12 | **Build & Run Process** → **Build & run process**, **Run details**, & runtime insight buttons | None (updates live while running) | Shows a live phase notice (rebuilding from the pinned commit or starting on the cluster), the 4-stage progress bar, **Source**, **Build**, and **Deployment** tables, **Stages**, **Build logs**, and insight buttons (**Pods**, **Logs**, **Metrics**, **Traces**, **Service level objectives**, **Environment**) | When ready, use **View in Kubernetes**, inspect live pods/logs/metrics/traces inline (or open each screen in a new tab), or click the live endpoint link; if publishing the web address failed while the service is running, an alert reads **Deployed with problems** with fix steps |
| 13 | **Run History** → **Recent runs** | Click **View process & details**, **View in Kubernetes**, **Start / restart**, or **Roll back to the previous good version** | Lets you audit past releases, quickly re-launch a proven package, or undo a bad release with a logged reason | **Start / restart** and **Roll back to the previous good version** open as full pages with a back arrow; confirming creates a new tracked run and switches to **Build & Run Process** |

### Launching a service from start to finish

1. **Sign in and check readiness:** Make sure you are signed in from the top bar. On the **Deploy** tab, glance at **Requirements & settings**; if any critical item says **Needs attention**, expand **Show details** to see why it matters and how to fix it.
2. **Pick your code (1. Source & Service):** Choose a **Repository**, then a **Branch**, then a **Commit**. Once a commit is chosen, service cards appear automatically. Use **Search services** if the repository has many services, click the card you want to launch, and review **Dockerfile details** if shown.
3. **Choose how it is built (2. Build & Artifact):** Pick your **Build mode**. If you choose a local build, fill in **Image repository** and **Image digest**. For server or CI builds, the platform handles those details for you.
4. **Pick the destination (3. Target & Rollout):** Select your **Service**, **Environment**, **Port**, **Cluster** (the platform's own cluster is preselected because connected clusters cannot be deployed to yet), and optional **Strategy plan**. If a service, environment, or plan does not exist yet, choose the **+ Create new ...** option directly inside the dropdown; those creation forms open as full pages with a back arrow.
5. **Start and follow the launch:** Click **Deploy service**. The portal moves to **Build & Run Process**, displaying a live phase notice (such as rebuilding from the pinned commit or starting on the cluster), the 4-stage progress bar, and updating automatically until the run finishes. If a stage fails—including if the web address could not be published even though the service started (**Deployed with problems**)—scroll down to **Everything to fix** and **Build logs** to read the exact plain-language guidance and output. Once running, use the inline **Pods**, **Logs**, **Metrics**, **Traces**, **Service level objectives**, and **Environment** buttons to inspect live health without leaving the run page.
6. **Review or undo from Run History:** Open **Run History** to view every past deployment. On any finished release you can click **Start / restart** (opens a full-page confirmation): a release the platform built is rebuilt from its stored commit and Dockerfile (so it works even when the old image is gone), any other is deployed again by its stored image. On a **Ready** release you can also use **Roll back to the previous good version** (full page) to compare **Running now** with **Will be restored**, pick a **Reason**, and confirm.

#### Deploy tab — Source & Build

Look at the readiness bar at the top first (**Check again** or **Details**), then fill in **1. SOURCE & SERVICE** by picking your **Repository**, **Branch**, and **Commit**, followed by **Build mode** under **2. BUILD & ARTIFACT**. Locking in both the exact code version and how it is built ensures every release is repeatable and easy to trace later.

![Deployments Deploy tab showing the readiness bar, Source & Service selectors, and Build & Artifact build mode picker](/screenshots/step-deploy-1-form.png)

#### Deploy tab — Target & Rollout

Scroll down the **Deploy** tab to **3. TARGET & ROLLOUT**, choose the **Service**, **Environment**, **Port**, and optional **Strategy plan**, and then click the green **Deploy service** button. This step decides where your application runs and how traffic moves during the update, while the **Pending approvals** and **Application deployments** areas appear right below.

![Deployments Deploy tab lower section showing Target & Rollout fields, the green Deploy service button, and the Pending approvals and Application deployments sections below](/screenshots/step-deploy-2-target.png)

#### Build & Run Process tab

After clicking **Deploy service**, follow progress on **Build & Run Process** (when no run is active yet, click **Go to Deploy** to start one) and scroll down to monitor **Pending approvals** and **Application deployments**. Watching this screen lets you track all four launch stages in one place and review any multi-environment deployments waiting for a decision.

![Deployments Build & Run Process tab showing the empty-run Go to Deploy button above the Pending approvals and Application deployments sections](/screenshots/step-deploy-3-process.png)

#### Run History tab

Open **Run History** and click **Refresh runs** whenever you want to check the **Recent runs** table for past launches and rollback records. Having this complete history makes it simple to confirm what ran earlier, re-launch a proven version, or undo a bad release with a logged reason.

![Deployments Run History tab showing the Recent runs audit table and Refresh runs button](/screenshots/step-deploy-4-history.png)

#### Settings tab

Open **Settings** and use **Find in 2 settings...** to review the default **Rollout strategy** and **Replicas** count used when a launch request leaves those blank. Notice the banner at the top explaining these defaults are currently saved in your browser only and are not yet applied by the shared server.

![Deployments Settings tab showing the browser-only notice and the Rollout strategy and Replicas default fields](/screenshots/step-deploy-5-settings.png)

### Managing Application deployments and approvals

Below the three tabs, the **Application deployments** section lets teams complete a separate three-step setup:

1. **1. Register an application:** Enter **Application name** (required) plus optional display name, description, owner team, repository, branch, build recipe details, and image registry details, then click **Register application**.
2. **2. Add an environment:** Select the **Application**, enter **Environment name**, choose **Runs on** (**Kubernetes** or **Docker**), fill in the matching cluster/namespace or Docker host details, optionally check **Deployments here require approval**, and click **Add environment**.
3. **3. Deploy:** Choose the **Environment**, enter image details, **Replicas**, **Strategy** (**Rolling** or **Recreate**), optional ports, CPU/memory, health checks, start command, reason, and (for Kubernetes) **Join the service mesh** and network fields, then click **Deploy**.
4. **Pending approvals:** Any deployment waiting on review appears in the **Pending approvals** table above, where reviewers can click **Approve** or enter a **Reason for rejection** and click **Reject**.

### Change approval decision records

Between **Pending approvals** and **Application deployments**, the **Decision records** panel (`DecisionRecordsPanel`) provides quorum-based, immutable change approval records with a versioned audit trail. Active voters are pulled from the identity directory through `OrchestratorMemberDirectory` (`src/app/bridges/orchestrator__members.bridge.go`), which maps tenant subjects and display names (falling back to email) and fails closed if the directory is unavailable.

#### Using Decision records in the portal

1. Click **New record** to open **New change approval record**. Enter **Title** (required, up to 2,000 characters), **Change class** (required, up to 2,000 characters), optional **Change reference (optional)**, select one or more **Eligible voters** from the active tenant directory, set **Yes votes needed (of N voters)** (`1 <= quorum <= voter count`), and choose a future **Voting deadline** (entered in local time and sent as UTC). Click **Open voting**.
2. Pick a record from the **Record** selector to inspect its status badge (**Voting open**, **Adoptable**, **Quorum not met**, or **Adopted**), **Vote snapshot** (tally of yes/no/abstain and each eligible voter's status and comment), and metadata.
3. If you are an eligible voter and voting is still open (status `OPEN` and before `deadline`), enter **Your comment (required for No)** and click **Vote yes**, **Vote no**, or **Abstain**. Dissent (`NO`) requires a non-empty comment.
4. Once `tally.yes >= quorum` while the record is still `OPEN`, the status becomes **Adoptable**. Enter a **Rationale**, choose a **Follow-up owner** (must be an eligible voter and still an active tenant member), and click **Record decision**.
5. An **Adopted** record is immutable. To revise or overturn it, click **Reverse with a new version** to open a new version (`versionNo + 1`) linked via `supersedesId`.

#### REST API endpoints

All endpoints enforce tenant isolation via the verified principal and require `Idempotency-Key` on `POST` mutations:

| Method & Path | Permission | Concurrency / Notes |
| --- | --- | --- |
| `GET /api/v1/decision-records` | `infrastructure:read` | Cursor-paginated list of tenant records with computed `tally`, `votingClosed`, and `viewerEligible`. |
| `POST /api/v1/decision-records` | `infrastructure:write` | Creates an `OPEN` record (`201 Created`, `Location`, `ETag`). |
| `GET /api/v1/decision-records/{id}` | `infrastructure:read` | Returns single record with `ETag`. |
| `GET /api/v1/decision-record-members` | `infrastructure:read` | Cursor-paginated active tenant members from the identity directory. |
| `POST /api/v1/decision-records/{id}/votes` | `infrastructure:read` | Requires `If-Match` version header; casts/updates an eligible voter's `YES`, `NO`, or `ABSTAIN` vote and returns the new `ETag`. |
| `POST /api/v1/decision-records/{id}/adopt` | `infrastructure:execute` | Requires `If-Match` version header; adopts an `OPEN` record meeting quorum and returns the new `ETag`. |

#### Database schema & RLS

Migration `20270101170000_create_decision_records.up.sql` creates two tables with `ENABLE` and `FORCE ROW LEVEL SECURITY` (`tenant_id = NULLIF(current_setting('app.current_tenant_id', true), '')`) and `SELECT, INSERT, UPDATE` grants (no `DELETE`) for `svc_deployment_orchestrator`:

- `deployment_orchestrator.decision_records` — PK `(tenant_id, id)`, unique self-FK `(tenant_id, supersedes_id)` (`ON DELETE RESTRICT`), `status IN ('OPEN', 'ADOPTED')`, `quorum > 0`, `version_no > 0`, `version > 0`, and a `CHECK` requiring `rationale`, `follow_up_owner_id`, `adopted_by`, and `adopted_at` when `ADOPTED`.
- `deployment_orchestrator.decision_voters` — PK `(tenant_id, record_id, voter_id)`, FK to `decision_records` (`ON DELETE RESTRICT`), `choice IS NULL OR choice IN ('YES', 'NO', 'ABSTAIN')`, dissent `CHECK (choice IS DISTINCT FROM 'NO' OR comment <> '')`, and `char_length(comment) <= 2000`.
- **Immutability triggers:** `do_decisions_immutable` blocks `UPDATE` and `DELETE` once `status = 'ADOPTED'`, and `do_decision_voters_immutable` blocks `INSERT`, `UPDATE`, and `DELETE` on votes belonging to an `ADOPTED` record.

#### Key domain rules & caveats

- **Fail-closed audit trail:** Every create, vote, and adopt records an audit entry before persisting; if the audit port is unavailable or fails, the mutation is refused.
- **Single supersession:** Only an `ADOPTED` record can be superseded, and each adopted record can be superseded at most once.
- **Adoption timing:** `AdoptDecision` verifies `status == 'OPEN'` and `tally.yes >= quorum`; it does not block adopting a record that already met quorum after its voting deadline passes.
- **Voting permission scope:** `POST /api/v1/decision-records/{id}/votes` checks `infrastructure:read` at the router and enforces voter eligibility in domain rules, whereas adoption requires `infrastructure:execute`.

## Real-world example

Priya's billing team needs to ship an invoice reminder update before the end of the month. On the Deploy tab, she confirms the readiness bar is green, selects the exact repository, branch, and commit, chooses a saved strategy plan, and clicks Deploy service. When the first test launch stops midway through the 4-stage pipeline, the Everything to fix summary highlights a missing setting in plain English—she corrects it, re-runs the launch, and watches the service go live with a clickable endpoint. A week later, another teammate uses Run History to compare versions and verify every release in one place.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Start launch on Deploy tab"] --> B{"All critical requirements ready?"}
    B -->|"No"| C["Expand Show details, fix item, and Save"]
    C --> B
    B -->|"Yes"| D["Run 4-stage Build & Run Process"]
    D --> E{"Live updates still active?"}
    E -->|"No"| F["Click Resume live updates or Refresh runs"]
    F --> D
    E -->|"Yes"| G{"All 4 stages passed?"}
    G -->|"Yes"| H["Service live — View in Kubernetes or open endpoint"]
    G -->|"No"| I["Open Everything to fix and Build logs"]
    I --> J["Fix issue and launch again, or roll back in Run History"]
```

## Frequently asked questions

**Does clicking Deploy service immediately replace what customers see?**
Not in one blind jump if you choose a strategy plan. The platform runs all four stages step by step and moves traffic according to your selected plan, keeping the previous release history ready if you need to undo it.

**Why does the screen block or warn me when a requirement says Needs attention?**
It prevents you from waiting through a full build only to hit a predictable failure at the end. Checking and saving those prerequisites up front turns a long troubleshooting loop into a quick fix before launch.

**Can we re-run an older version without digging through old code?**
Yes. Open Run History, find any finished release, and click Start / restart—or pick Roll back to the previous good version to compare what is running now with what will be restored and record your reason.

## Common mistakes & troubleshooting

- **Only the platform's own cluster can be deployed to:** The **Cluster** picker preselects the platform's own cluster and excludes other connected clusters. Submitting a deployment or application environment targeting a different cluster ID is refused with a validation error until connected-cluster deployment is supported.
- **Deployed with problems banner after a launch succeeds:** If the service starts but publishing its browser address fails, the run shows **Deployed with problems** along with the exact cause and fix (for example, missing routing platform settings, allowed Git host, or cluster delivery settings). When publishing succeeds and no approval is required, the route is applied immediately only if the requester also holds the apply permission; otherwise it waits in **Routing → Network changes**.
- **Keep built images when deploying to your own server:** Under **Requirements & settings**, **Keep built images** defaults to the platform setting. Turn it to **Keep** before building an image you plan to send to your own server; choose **Remove** to clear images after they load into the cluster and save disk space.
- **Metrics and Traces buttons disabled on a run:** The inline **Pods** button reads live pods for the run directly, while **Metrics** and **Traces** require a cluster to be selected first. If the cluster cannot be read, **Pods** reports that pods are unavailable rather than failing the whole status check.
- **No repositories or services showing up:** Repositories must be registered under **Source control** before they appear in **1. Source & Service**. If a commit shows no Dockerfile or Compose service, pick a different branch or commit that contains one.
- **CI build cannot start:** A CI build requires a **Branch** to be selected (not just a commit). If the platform tells you the build workflow is missing from your repository, use the action banner shown right below the form or on the **Build & Run Process** tab.
- **Live updates paused:** If a deployment runs for a very long time or encounters repeated connection errors, live updates pause automatically. Click **Resume live updates** or **Refresh runs** to check the latest status.
- **Environments requiring approval in Application deployments:** On the newer **Application deployments** form, checking **Deployments here require approval** displays a warning that the platform cannot verify those approvals automatically yet, so new requests to that environment will be refused.

## Real Platform Portal screen

![Real Platform Portal screen for Release Coordinator](/screenshots/portal-deployment-orchestrator.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

**Ready to use** — Guided deployments, source and service discovery, server/CI/local build options, the 4-stage progress pipeline, detailed logs, redeploys, rollbacks, and quorum-based **Decision records** (with immutable adopted state and directory-backed voters) are active. Approval verification for the newer **Application deployments** sub-section is still being completed.

## Related guides

- [Deployment pipeline overview](/docs/guides/deployment-pipeline)
- [Code Home Connections](/docs/features/source-control-integration)
- [Safe Rollout Options](/docs/features/deployment-strategies)
- [Automatic Safety Rewind](/docs/features/automated-rollback)
- [Image security screening](/docs/features/image-security)
