---
title: "Internal Traffic Network"
summary: "Check how services talk to each other behind the scenes, enroll team namespaces safely, and inspect live health, traffic, and traces."
order: 6
updated: 2027-01-01
---

# Internal Traffic Network

The **Service mesh** screen (paired with the **Observability → Mesh** tab) lets you manage how applications communicate with each other inside a cluster. You can verify the health of the internal network, enroll or remove team namespaces with built-in safety checks, inspect every service's callers and dependencies, trace individual requests, and configure shared platform limits. Legacy `#mesh-observability` links redirect to **Observability**.

## How the flow works

```mermaid
flowchart LR
    A["Admin saves limits on Settings tab"] --> B["Enter Cluster ID and Time window, click Load cluster"]
    B --> C["Check Cluster tab for network health and topology"]
    B --> D["Open Namespaces tab to validate and enroll"]
    D --> E["Confirm workload restart requirement"]
    E --> F["Inspect Services and Observability telemetry"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Service mesh** → **Settings** tab (Platform Admin, first-time setup) | **Request timeout (seconds)**, **Maximum items per list**, **Default telemetry window (seconds)**, **Maximum telemetry window (seconds)**, and **Time window choices (minutes, comma separated)** | The platform assumes no hidden limits—all other tabs stay unavailable until these settings are saved | Clicking **Save settings** unlocks the rest of the **Service mesh** and **Observability → Mesh** screens |
| 2 | **Service mesh** → Top bar → **Cluster ID**, **Time window (minutes)** → **Load cluster** | The cluster identifier you want to inspect and a telemetry window from the saved choices | Scopes every tab below to the selected cluster and time range | Loads live status, lists, and metrics for that cluster |
| 3 | **Cluster** tab → Sub-tabs **Overview**, **Status**, **Version**, **Capabilities**, **Control plane**, **Workloads**, **Topology** | None | Gives a full health check of the internal network software, running workloads, and service-to-service map | Displays live properties and tables for the selected sub-tab |
| 4 | **Namespaces** tab → **Enroll** on an unprotected row | Choose which team namespace should join the network | Lets you opt a service space in safely without touching protected system namespaces | Runs an automatic validation check and opens a confirmation popup listing any findings |
| 5 | **Namespaces** tab → Confirm checkbox → **Enroll namespace** | Read the validation findings and confirm that workloads in that namespace must be restarted | Ensures nobody accidentally enrolls a space without knowing a restart is required to attach the network proxy | Marks the namespace as enrolled and updates **Pods with sidecar** and **Restart needed** counts |
| 6 | **Namespaces** tab → **Unenroll** | Choose an enrolled, unprotected namespace | Cleanly removes a team space from the internal network when no longer needed | Updates the table right away |
| 7 | **Services** tab → Pick **Service** → Browse sub-tabs | Search and pick a service (shown as namespace / name) | Shows **Details**, **Health**, **Versions**, **Endpoints**, **Routes**, **Traffic**, **Callers**, **Dependencies**, **Metrics**, **Version metrics**, **Request metrics**, **Traces**, and **Logs** | Updates live using the chosen **Time window (minutes)** |
| 8 | **Service mesh → Observability** tab (or **Observability → Mesh**) → Browse sub-tabs & **Trace ID** lookup | Optional **Trace ID** to inspect one specific request | Views **Summary**, **Topology**, **Traffic**, **Latency**, **Errors**, **Throughput**, **Connections**, and **Traces** across the cluster | Clicking **Open trace** loads the full step-by-step path of that request |

### Enrolling a namespace in 4 quick steps

1. **Confirm settings exist:** If you see a notice saying mesh settings are not saved yet, ask a Platform Admin to complete the **Settings** tab first.
2. **Load your cluster:** Enter the **Cluster ID**, choose a **Time window (minutes)**, and click **Load cluster**.
3. **Validate before joining:** Open **Namespaces** and click **Enroll** next to the team namespace you want to add. Review any validation warnings shown inside the popup.
4. **Confirm and restart workloads:** Check the confirmation box acknowledging that workloads in that namespace must be restarted, then click **Enroll namespace**. Watch the **Pods with sidecar** and **Restart needed** columns to verify every copy picks up the network proxy.

## Real-world example

A loyalty-rewards team notices that checkout requests occasionally stall when talking to their points service, but nobody can tell which handoff is slowing down. After a Platform Admin confirms the shared limits on the Settings tab, the team loads their cluster, enrolls their own namespace after reading the validation findings, and restarts running copies so each pod gains a network proxy. Minutes later, they open the Services tab and Trace ID lookup to follow a single request end to end and spot the exact slow hop.

## What happens if something pauses or fails?

```mermaid
flowchart TD
    A["Open Service mesh and load Cluster ID"] --> B{"Shared limits saved on Settings tab?"}
    B -->|"No"| C["Ask Platform Admin to save all five settings first"]
    C --> A
    B -->|"Yes"| D["Click Enroll on an unprotected namespace"]
    D --> E{"Validation check looks safe?"}
    E -->|"No"| F["Review findings or check if marked Protected"]
    E -->|"Yes"| G["Confirm restart requirement and enroll"]
    G --> H{"All pods show sidecar attached?"}
    H -->|"No"| I["Restart remaining pods to clear Restart needed"]
    I --> H
    H -->|"Yes"| J["Inspect live topology, callers, and Trace ID lookup"]
```

## Frequently asked questions

**Why do some namespaces have no Enroll or Unenroll button?**
Critical system spaces are marked Protected so nobody can accidentally alter core platform networking from the self-service screen.

**Why does a namespace still say Restart needed after I enroll it?**
Enrolling turns on the internal network proxy for newly started copies, while existing running copies keep going until they are restarted to pick up the proxy.

**Can we trace one specific slow customer request without sifting through every service?**
Yes. Open **Service mesh → Observability** or **Observability → Mesh**, paste the Trace ID, and click Open trace to view that single request's path step by step.

## Common mistakes & troubleshooting

- **Other tabs fail to load or show an alert about settings:** Until a Platform Admin saves values for all five fields on the **Settings** tab, reads on the other tabs cannot run. Save the settings first, then reload the cluster.
- **No Enroll or Unenroll button next to a namespace:** System or critical namespaces are marked **Protected** so they cannot be changed accidentally from the portal.
- **Pods show "Restart needed" after enrolling:** Enrolling a namespace turns the network on for future copies. Existing running copies need a restart before **Pods with sidecar** matches the total pod count.

## Real Platform Portal screen

![Real Platform Portal screen for Internal Traffic Network](/screenshots/portal-mesh.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records. Captured on 2026-12-28, before the 2027-01-01 consolidation of standalone Mesh observability into **Observability → Mesh** and the **Service mesh / Routing / Domains** networking switcher.

## Current status

**Ready to use** — Cluster inspection, validation-backed namespace enrollment and removal, service dependency and health panels, trace lookup, observability views, and operator limit settings are active.

## Related guides

- [Platform architecture overview](/docs/guides/architecture)
- [Traffic Switch & Web Paths](/docs/features/routing)
- [Safe Rollout Options](/docs/features/deployment-strategies)
- [Centralized observability](/docs/features/centralized-observability)
