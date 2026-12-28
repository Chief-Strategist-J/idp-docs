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

## Real-world example

During a Monday morning operations briefing, service owner Rosa opened **Incidents** to verify whether any unresolved disruptions remained from the weekend. Reviewing the live **Incidents** list on the **History** tab confirmed all clear in seconds, saving the team from searching across chat threads. Afterward, the team documented their target **Escalation delay** so new on-call responders know how soon a backup teammate should be paged if an alert goes unanswered.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Open Incidents screen"] --> B{"Incident list answering normally?"}
    B -->|"No"| C["Verify sign-in and recheck status banner"]
    C --> D{"Still unavailable?"}
    D -->|"Yes"| E["Escalate to platform operations team"]
    D -->|"No"| F["Review Incidents list on History tab"]
    B -->|"Yes"| F
    F --> G{"Need to declare major failover outage?"}
    G -->|"No"| H["Track status and coordinate responders"]
    G -->|"Yes"| I["Open Disaster recovery to declare incident"]
```

## Frequently asked questions

**Where do I go if I need to actively declare a major outage right now?**
This screen currently offers a read-only **Incidents** history view rather than a live declaration form. For a major outage requiring region switchover, open **Disaster recovery** and use the **Incident declaration & failover** panel.

**Does an empty list mean monitoring is broken?**
Not necessarily. First check the readiness banner at the top of the screen; if it shows the platform is answering normally, an empty list simply means no incidents are recorded for your organization right now.

**If I lower the Escalation delay on the Settings tab, will backup staff be paged faster?**
No. That preference is currently saved in your browser only as a documented team target and is not yet wired to an automated paging service.

## Real Platform Portal screen

![Real Platform Portal screen for Outage and alert coordination](/screenshots/portal-incident-management.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Partially available in the portal. Live **Incidents** viewing is active on the **History** tab, while an interactive incident triage console and shared settings storage are not yet built on this screen.

## Related guides

- [Live activity and health view](/docs/features/centralized-observability)
- [Service reliability goals](/docs/features/slo-management)
- [Backup and recovery](/docs/features/disaster-recovery)
