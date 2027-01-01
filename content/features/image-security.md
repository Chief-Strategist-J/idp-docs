---
title: "Safety checks for software packages"
summary: "Check scanner readiness, assess whether a container package is safe to launch, track running versions, quarantine risky builds, and record approved waivers."
order: 18
updated: 2026-12-30
---

# Safety checks for software packages

The **Image security** screen (under **Security / Image security**) makes sure only scanned, trustworthy software packages run in your environment. On this screen you can confirm which scanners are ready, check whether a specific package should be allowed to deploy, inspect every running package version, trigger a rescan of older packages, quarantine unsafe builds, and record temporary approved exceptions when remediation must wait.

## How the flow works

```mermaid
flowchart TD
    A["Check Scanner backends"] --> B["Assess image admission"]
    B --> C{"Admitted?"}
    C -->|"Yes"| D["Record in runtime inventory"]
    C -->|"No"| E{"Approved waiver needed?"}
    E -->|"Yes"| F["Create vulnerability waiver"]
    E -->|"No"| G["Quarantine digest"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → **Scanner backends** → **Refresh** or **Trigger stale rescan** | Signed-in session | Shows whether the *Default*, *Self-hosted*, and *Cloud GCP* scanners are ready and lets you re-check packages that have gone stale using each entry's stored image repository | Displays active scanner readiness badges and reports how many stale packages were rescanned (entries with no stored repository are skipped) |
| 2 | **Console** tab → **Assess image admission** → **Assess image** | **Image repository**, **Image digest**, **Namespace**, **Exposure** (*INTERNAL_ONLY*, *INTERNET_FACING*, or *PRIVILEGED*), and **Scanner mode** (*Default*, *Self-hosted*, or *Cloud GCP*) | Tests whether a software package meets safety standards before it rolls out | Shows a verdict banner listing whether it is admitted, critical and high vulnerability counts, exposed secrets count, software bill of materials status, and any block reason (if the scanner is unavailable, it fails closed stating the image was *NOT scanned*) |
| 3 | **Console** tab → **Runtime digest inventory** → **Filter by digest** → **Search digest** | Optional package digest to narrow the table | Helps security teams quickly find every workload currently running a specific package version | Filters the table down to matching workloads, namespaces, clusters, container slots, and last scanned times (items not yet scanned display **Not scanned yet**) |
| 4 | **Console** tab → **Runtime digest inventory** → **Quarantine** | The risky entry row | Stops future deployments from launching a known-bad package version | Asks for confirmation; after confirming, quarantines the digest and reports how many workloads are affected |
| 5 | **Console** tab → **Record runtime inventory entry** → **Record entry** | **Cluster ID**, **Workload name**, **Pod slot** (*CONTAINER*, *INIT_CONTAINER*, *NATIVE_SIDECAR*, *IMAGE_VOLUME*, or *EPHEMERAL_DEBUG*), plus the image digest and namespace from the form above | Keeps the inventory accurate for workloads whose running packages are tracked manually | Adds the running package entry to the **Runtime digest inventory** table |
| 6 | **Console** tab → **Create vulnerability waiver** → **Create waiver** | **Image digest**, **Vulnerability identifier**, **Approved by**, **Reason**, and **Compensating controls** | Documents a temporary, approved risk exception with clear mitigations (automatically set to expire after 14 days) | Saves the waiver so teams have an auditable record of why a fix was briefly deferred |
| 7 | **Settings** tab → **Gate** → **Blocking vulnerability severity** | Lowest severity level that should halt a deployment | Clarifies your team's intended threshold for blocking risky releases | Saved in this browser as a reference preference |
| 8 | **History** tab | Signed-in session | Displays live **Image inventory** and **Backends** summaries directly from the platform | Shows current stored records for quick review |

## Common mistakes & troubleshooting

- **Recording an inventory entry says a field is missing:** The **Record runtime inventory entry** form reuses the **Image digest** and **Namespace** typed into **Assess image admission** directly above it. Fill those two fields first before clicking **Record entry**.
- **Waiver expires unexpectedly:** Waivers created from this screen last 14 days automatically. Before the deadline passes, rebuild the package with a fix or submit a renewed waiver with updated **Compensating controls**.
- **Scanner shows Off in the top bar or reports "image NOT scanned":** If *Self-hosted* or *Cloud GCP* reads *Off*, switch **Scanner mode** to *Default* when assessing an image, or ask your platform administrator to finish connecting that scanner. When a scanner cannot be reached, admission fails closed and reports *image NOT scanned, scanner unavailable (fail-closed)* so you never mistake an outage for a clean scan.
- **Stale rescan skips an entry or row says "Not scanned yet":** The platform tracks each running package's image repository behind the scenes (tags dropped) so rescans check the actual image. Entries without a recorded repository are skipped during stale rescans, and entries with no completed scan yet display **Not scanned yet** in the **Scanned** column. (The repository name is stored on the backend record and is not shown as a separate column in the table yet.)

## Real-world example

Before a major seasonal campaign, the storefront team tested a new software package on **Image security** and received a blocked verdict due to a high-severity flaw. Using **Filter by digest**, security analyst Jordan checked which running workloads already used that version and clicked **Quarantine** to prevent new copies from launching. Because the upstream fix was due five days later, the team filed a documented 14-day waiver with compensating controls so leadership had full visibility until the patched package rolled out.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Assess software package"] --> B{"Admitted by scanner checks?"}
    B -->|"Yes"| C["Allow release and track in inventory"]
    B -->|"No"| D{"Scanner unavailable or stale?"}
    D -->|"Yes"| E["Switch to Default scanner or trigger rescan"]
    E --> A
    D -->|"No"| F{"Immediate fix available?"}
    F -->|"Yes"| G["Quarantine digest and rebuild package"]
    F -->|"No"| H["Submit 14-day waiver with mitigations"]
    H --> I{"Reviewer approves exception?"}
    I -->|"Yes"| J["Run temporarily until waiver expires"]
    I -->|"No"| G
```

## Frequently asked questions

**What is the difference between quarantining a package and creating a waiver?**
Quarantining stops future launches of a known-bad version right away. A waiver is a short-term, approved exception lasting 14 days that documents why a fix must wait and what safety measures reduce the risk in the meantime.

**What happens when a 14-day vulnerability waiver reaches its expiration date?**
The exception expires automatically so temporary deferrals never turn into forgotten permanent risks. Your team must either ship a fixed version before the deadline or submit a newly approved waiver with updated mitigations.

**Do we need every scanner badge to show active before checking a package?**
No. If a specialized scanner shows Off, you can run checks with the Default scanner mode while your platform administrator finishes connecting the optional scanner.

## Real Platform Portal screen

![Real Platform Portal screen for Safety checks for software packages](/screenshots/portal-image-security.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready to use. Scanner status checks, admission assessments, runtime digest inventory, quarantine actions, and 14-day vulnerability waivers are live on the **Console** tab. The **Blocking vulnerability severity** setting on the **Settings** tab is currently saved in your browser only.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Safe storage for passwords and keys](/docs/features/secrets-management)
- [Automated company rules](/docs/features/policy-as-code)
