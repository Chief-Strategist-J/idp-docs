---
title: "Organization-wide operating rules"
summary: "Set and review your organization's active regulatory regime, including data residency regions, encryption key custody, audit retention, and recovery targets."
order: 20
updated: 2026-12-28
---

# Organization-wide operating rules

The **Regulatory regime** screen (under **Governance / Regulatory regime**) defines the top-level legal and operational boundaries for your organization. On this screen you can review the currently active compliance rules—where data is allowed to live, how encryption keys are controlled, how long audit logs must be kept, and how fast critical systems must recover—or register and activate a new regime policy.

## How the flow works

```mermaid
flowchart LR
    A["Review Active regulatory regime"] --> B["Enter jurisdiction and regions"]
    B --> C["Choose key custody and isolation"]
    C --> D["Set audit retention and recovery targets"]
    D --> E["Click Register regime"]
    E --> F["Policy activates for organization"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → **Active regulatory regime** → **Refresh** | Signed-in session | Lets you verify the compliance rules currently enforced for your organization | Shows the active policy's **Public ID**, **Jurisdiction**, **Data residency regions**, **Audit retention (days)**, **Key Management Service custody**, **Cluster mode**, **Tenant isolation**, Tier 0 and Tier 1 recovery targets, **Topology**, and version |
| 2 | **Console** tab → **Register and activate regime policy** → jurisdiction and residency fields | **Jurisdiction** (for example, *EU-GDPR*), optional **External ID**, **Audit retention (days, minimum 30)**, and **Allowed residency regions (comma-separated)** | Declares which legal framework applies, keeps audit history long enough for regulators, and restricts where tenant data may be stored | Prepares the geographic and retention boundaries for the policy |
| 3 | **Console** tab → **Register and activate regime policy** → custody and isolation selectors | **Key Management Service custody mode** (*CMEK*, *EKM*, or *DOD_KMS*), **Cluster mode** (*GKE_STANDARD* or *GKE_AUTOPILOT*), and **Tenant isolation** (*INTERNAL_ONLY* or *SHARED_EXTERNAL*) | Defines who controls encryption keys and how tightly workloads are separated from outside traffic | Sets the security and hosting posture required for all workloads under this regime |
| 4 | **Console** tab → **Register and activate regime policy** → recovery and region numbers → **Register regime** | **Tier 0 Recovery Time Objective (minutes)**, **Tier 0 Recovery Point Objective (minutes)**, **Tier 1 Recovery Time Objective (minutes)**, **Tier 1 Recovery Point Objective (minutes)**, **Primary regions**, and **Standby regions** | Establishes maximum outage duration, acceptable data loss window, and backup region counts for your most important tiers | Activates the new regime policy and updates **Active regulatory regime** with its new Public ID and version |
| 5 | **Settings** tab → **Residency** → **Allowed geographic regions** | Permitted cloud regions list | Keeps a quick local reference of approved operating regions | Saved in this browser only |
| 6 | **History** tab | Signed-in session | Reads the live **Active regime** record directly from the platform | Confirms the currently stored policy summary |

## Common mistakes & troubleshooting

- **Active regulatory regime shows empty:** That simply means no regime policy has been registered for your organization yet. Fill out the **Register and activate regime policy** form below and click **Register regime**.
- **Form rejects Audit retention:** The minimum allowed value for **Audit retention (days, minimum 30)** is 30 days. Enter 30 or higher (for example, 365 for a full year).
- **Multiple regions not recognized:** Separate each approved region with a comma in **Allowed residency regions (comma-separated)**—for example, two regional names separated by a comma and space.

## Real Platform Portal screen

![Real Platform Portal screen for Organization-wide operating rules](/screenshots/portal-platform-regime.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready to use. Viewing the active regime and registering or activating a new regulatory regime policy are live on the **Console** tab. The **Allowed geographic regions** field on the **Settings** tab is currently saved in your browser only.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Automated company rules](/docs/features/policy-as-code)
- [Access permissions](/docs/features/role-based-access-control)
