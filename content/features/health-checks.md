---
title: "App readiness checks"
summary: "Verify live Liveness and Readiness health signals under Observability → Health & Diagnostics → Platform probes."
order: 25
updated: 2027-01-01
---

# App readiness checks

Platform readiness checks now live under **Observability → Health & Diagnostics → Platform probes** (alongside the **Health checks**, **Entity health & impact**, and **Investigations & root causes** tabs). The standalone **Health checks** sidebar entry has been consolidated into **Observability**; legacy `#health-checks` links redirect automatically. Live **Liveness** (`/healthz`) and **Readiness** (`/readyz`) answers appear in **Platform probes**. The former standalone **Settings**, **History**, and **Create & Run** tabs were removed during consolidation; **Observability → Settings** only holds **Log retention period**, **Metrics scrape interval**, and **Trace sampling rate**.

## How the flow works

```mermaid
flowchart LR
    A["Open Observability"] --> B["Select Health & Diagnostics"]
    B --> C["Open Platform probes tab"]
    C --> D["Inspect Liveness (/healthz) and Readiness (/readyz)"]
    B --> E["Switch to Health checks, Entity health & impact, or Investigations & root causes"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Observability → Health & Diagnostics** | Signed-in session | Opens all health and diagnostic views in one hub | Displays four tabs: **Health checks**, **Entity health & impact**, **Investigations & root causes**, and **Platform probes** |
| 2 | **Platform probes** tab → **Liveness** and **Readiness** | Sign in if prompted | Shows the live answers confirming the platform is running (**Liveness**, `/healthz`) and ready to handle requests (**Readiness**, `/readyz`) | Displays current status results fetched directly from the platform |
| 3 | **Health checks** tab (service checks) | Signed-in session | Reviews service-level checks alongside platform probes | Lists check results inside the same hub |
| 4 | **Entity health & impact** tab | Signed-in session | Checks whether unhealthy dependencies affect related services | Helps narrow blast radius before escalating |
| 5 | **Investigations & root causes** tab | Signed-in session | Tracks active diagnostics and root-cause findings | Keeps follow-up context next to live health signals |

## Common mistakes & troubleshooting

- **Platform probes shows Unavailable or an error:** Check which of **Liveness** (`/healthz`) or **Readiness** (`/readyz`) reported the issue, then refresh after investigation.
- **No standalone Health checks sidebar item appears:** That is expected after the 2027-01-01 consolidation into **Observability → Health & Diagnostics → Platform probes**. Legacy `#health-checks` links redirect to **Observability**.
- **Former probe interval / failure threshold Settings fields are missing:** Those browser-only reference fields belonged to the retired standalone screen and are not part of **Observability → Settings**.

## Real-world example

Right after a scheduled maintenance window, release coordinator Ben opened **Observability → Health & Diagnostics → Platform probes** to double-check that the platform was back up and ready for normal traffic. Both **Liveness** and **Readiness** reported healthy answers, giving him quick confirmation to announce the all-clear to customer teams.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Open Observability → Health & Diagnostics → Platform probes"] --> B{"Liveness (/healthz) passing?"}
    B -->|"No"| C["Platform may be down; alert operations team"]
    B -->|"Yes"| D{"Readiness (/readyz) passing?"}
    D -->|"No"| E["Running but not ready for traffic; hold releases"]
    E --> F["Check Entity health & impact or Investigations & root causes"]
    F --> D
    D -->|"Yes"| G["Healthy and ready for normal traffic"]
```

## Frequently asked questions

**What is the difference between Liveness and Readiness in plain English?**
Liveness asks whether the platform is awake and running. Readiness asks whether it is fully prepared to safely handle real customer requests right now.

**Why should failures before unhealthy be higher than one?**
A single momentary network blip can cause one check to miss even when a service is actually fine. Waiting for a few consecutive failures avoids pulling healthy systems out of service unnecessarily.

**Can I still edit Probe interval or Failures before unhealthy on this screen?**
No. After consolidation into **Observability → Health & Diagnostics → Platform probes**, the legacy browser-only **Settings** tab was removed. **Observability → Settings** configures log retention, metrics scrape interval, and trace sampling rate.

## Real Platform Portal screen

![Real Platform Portal screen for App readiness checks](/screenshots/portal-health-checks.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records. Captured on 2026-12-28, showing the legacy standalone **Health checks** view before the 2027-01-01 move into **Observability → Health & Diagnostics → Platform probes**.

## Current status

Live **Liveness** (`/healthz`) and **Readiness** (`/readyz`) checks are active under **Observability → Health & Diagnostics → Platform probes**, alongside service **Health checks**, **Entity health & impact**, and **Investigations & root causes**. Shared probe-schedule configuration is not yet built on this screen.

## Related guides

- [Live activity and health view](/docs/features/centralized-observability)
- [Outage and alert coordination](/docs/features/incident-management)
- [Backup and recovery](/docs/features/disaster-recovery)
