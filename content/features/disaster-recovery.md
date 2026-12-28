---
title: "Backup and recovery"
summary: "Create recovery plans, check simulated readiness and data lag, rehearse drills, declare recovery incidents, and practice failover workflows."
order: 26
updated: 2026-12-28
---

# Backup and recovery

The **Disaster recovery** screen (under **Resilience / Disaster recovery**) lets teams design, rehearse, and coordinate failover plans between a primary region and a standby recovery region. On this screen you can create recovery plans, run readiness checks, inspect live replication lag, rehearse drills, declare a recovery incident, and initiate a switchover or failover.

> **Important note:** The real portal screen currently displays a yellow **Simulated results** banner. No cloud provider is connected for disaster recovery yet, so readiness checks, live Recovery Point Objective readings, drills, and failover runs are **simulated** and do not reflect or switch real clusters or databases.

## How the flow works

```mermaid
flowchart TD
    A["Create Disaster Recovery plan"] --> B["Check Readiness and Live lag"]
    B --> C["Run recovery drill"]
    C --> D{"Major outage?"}
    D -->|"No"| E["Keep plan rehearsed"]
    D -->|"Yes"| F["Declare incident"]
    F --> G["Initiate failover or switchover"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → **Create Disaster Recovery plan** → **Create Disaster Recovery plan** | **Plan name**, **Incident tier** (*TIER_0*, *TIER_1*, or *TIER_2*), **Primary region**, **Disaster Recovery region**, **Primary cluster**, **Disaster Recovery cluster**, **Topology** (*ACTIVE_ACTIVE*, *WARM_STANDBY*, *PILOT_LIGHT*, or *RESTORE_TO_NEW*), **Data store** (*CLOUD_SQL*, *ALLOYDB*, *SPANNER*, or *SELF_MANAGED*), **Secrets sync** (*GOOGLE_SECRET_MANAGER* or *VAULT_REPLICATED*), **Target Recovery Time Objective (seconds)**, and **Target Recovery Point Objective (seconds)** | Captures where systems run today, where they recover to, and the maximum allowed outage time and data lag | The new plan appears in the **Disaster Recovery plans** table and is pre-selected in the incident panel |
| 2 | **Console** tab → **Disaster Recovery plans** → **Readiness** | Plan row to inspect | Checks whether dependent systems report ready for a failover *(simulated today)* | Displays a **Readiness check** banner showing overall status and each dependency probe result |
| 3 | **Console** tab → **Disaster Recovery plans** → **Live Recovery Point Objective** | Plan row to inspect | Checks current data replication lag against your target *(simulated today)* | Displays a banner showing current lag versus target lag and whether it is within target |
| 4 | **Console** tab → **Disaster Recovery plans** → **Run drill** | Plan row (plus the **Synthetic-only drills** switch in the panel above) | Rehearses recovery to confirm measured recovery time and data lag meet your goals *(simulated today)* | Shows a pass/fail notice with measured recovery time and data lag in seconds |
| 5 | **Console** tab → **Incident declaration & failover** → **Declare incident** | **Plan**, **Scope** (*ZONE*, *REGION*, *PROVIDER_GLOBAL*, *DATA_CORRUPTION*, or *SECURITY_COMPROMISE*), **Declarer**, and **Evidence link** | Formally records the disruption and links supporting evidence before any switchover begins | Creates a recovery incident and automatically fills **Incident ID** below |
| 6 | **Console** tab → **Incident declaration & failover** → **Initiate failover** | **Incident ID** and **Mode** (*SWITCHOVER* for planned moves or *FAILOVER* for emergencies) | Moves traffic to the standby cluster under controlled approval *(simulated today)* | Asks for confirmation; after confirming, reports the started failover operation and its state |
| 7 | **Settings** tab → **Targets** and **Drills** | **Recovery Time Objective (minutes)**, **Recovery Point Objective (minutes)**, and **Recovery drill cadence (days)** | Records organization-wide recovery goals and drill schedule targets | Saved in this browser only |
| 8 | **History** tab | Signed-in session | Displays the live **Recovery plans** list pulled from the platform | Shows currently saved recovery plans |

## Common mistakes & troubleshooting

- **Treating green results as real cloud failover proof:** Always check the yellow **Simulated results** alert at the top of the **Console** tab. Until a cloud provider is connected, treat checks, drills, and failovers as workflow rehearsals rather than live infrastructure status.
- **Cannot initiate failover yet:** **Initiate failover** requires a valid **Incident ID**. Submit the **Declare incident** form right above it first so the ID fills in automatically.
- **No plans listed in the dropdown:** Create at least one plan using **Create Disaster Recovery plan** before trying to declare an incident.

## Real Platform Portal screen

![Real Platform Portal screen for Backup and recovery](/screenshots/portal-disaster-recovery.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready for workflow rehearsal (simulated execution). Plan creation, incident declaration, simulated readiness checks, simulated live lag checks, simulated drills, and simulated failovers are active on the **Console** tab. No live cloud provider is connected yet, and values on the **Settings** tab are saved in your browser only.

## Related guides

- [Outage and alert coordination](/docs/features/incident-management)
- [App readiness checks](/docs/features/health-checks)
- [Access permissions](/docs/features/role-based-access-control)
