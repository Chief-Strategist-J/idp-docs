---
title: "Outage and alert coordination"
summary: "Review active and historical incidents on the History tab and record your team's alert escalation delay target."
order: 24
updated: 2026-12-28
---

# Outage and alert coordination

The **Incidents** screen (under **Site Reliability Engineering / Incidents**) helps teams track service disruptions and coordinate timely escalation. Today this screen does not have an interactive triage console yet; instead, it provides a live **Incidents** list on the **History** tab, a readiness banner at the top, and an **Escalation delay** preference on the **Settings** tab.

## How the flow works

```mermaid
flowchart LR
    A["Open Incidents screen"] --> B["Check readiness timeline"]
    B --> C["Open History tab"]
    C --> D["Review live Incidents list"]
    B --> E["Open Settings tab"]
    E --> F["Set Escalation delay target"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | Top status banner on **Incidents** | Signed-in session | Shows whether the platform is answering incident queries, whether any incidents are recorded, and whether settings are filled in | Highlights any unavailable source or remaining setup item |
| 2 | **History** tab → **Incidents** | Sign in if prompted | Lets responders quickly inspect live incident records stored in the platform | Displays the current **Incidents** list |
| 3 | **Settings** tab → **Paging** → **Escalation delay** | Wait time before unacknowledged alerts page the secondary responder | Documents how quickly unacknowledged disruptions should escalate so nothing sits unattended | Saved in this browser as a team preference |
| 4 | **Create & Run** tab | No extra input needed | Walks through the checklist for using incident coordination | Directs you back to the readiness steps and live records |

## Common mistakes & troubleshooting

- **No Console tab for declaring or acknowledging incidents:** That is expected on this screen today. To declare a major outage tied to a backup region switchover, open **Disaster recovery** (**Incident declaration & failover**). Otherwise, inspect recorded incidents under **History** here.
- **Incidents list appears empty:** Make sure you are signed in. An empty list means no incidents are currently recorded for your organization.
- **Escalation delay does not notify responders automatically:** Values entered on the **Settings** tab are currently saved in your browser only and are not yet enforced by an automated paging system.

## Real Platform Portal screen

![Real Platform Portal screen for Outage and alert coordination](/screenshots/portal-incident-management.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Partially available in the portal. Live **Incidents** viewing is active on the **History** tab, while an interactive incident triage console and shared settings storage are not yet built on this screen.

## Related guides

- [Live activity and health view](/docs/features/centralized-observability)
- [Service reliability goals](/docs/features/slo-management)
- [Backup and recovery](/docs/features/disaster-recovery)
