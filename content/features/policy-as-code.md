---
title: "Automated company rules"
summary: "Create safety rules, promote them safely from draft to blocking, run audit scans, handle violations and temporary exceptions, and test proposed changes."
order: 19
updated: 2026-12-30
---

# Automated company rules

The **Policies** screen (under **Security / Policies**) turns your organization's written standards into automatic checks. On this screen you can define new rules, roll them out gradually from draft to warning to blocking, roll back any rule that causes surprises, scan existing workloads for problems, resolve violations, grant time-limited exceptions, and test a sample workload before launching it.

## How the flow works

```mermaid
flowchart LR
    A["Create policy in Draft"] --> B["Promote to CI"]
    B --> C["Promote to Audit"]
    C --> D["Promote to Warn"]
    D --> E["Promote to Deny"]
    E --> F{"Violation found?"}
    F -->|"No"| G["Workload allowed"]
    F -->|"Yes"| H["Resolve or grant exception"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → **New policy** → **Create policy** | **External ID**, **Name**, **Detection pair**, **Source** (*API*, *GIT*, or *SYSTEM*), **Enforcement** point, **Severity** (*CRITICAL*, *HIGH*, *MEDIUM*, or *ADVISORY*), **Initial state** (*DRAFT*, *CI_ONLY*, *AUDIT*, *WARN*, or *DENY*), **Rule expression**, optional **Description**, and **Allow policy exceptions** switch | Registers a clear rule with its severity and starting rollout stage so teams can verify it safely before blocking launches | The new rule appears in the **Active policies** table |
| 2 | **Console** tab → **Active policies** → **Promote to CI** / **Audit** / **Warn** / **Deny** (or **Rollback**) | Policy row to advance or step back | Moves rules gradually from testing to active enforcement, or immediately backs out a rule that blocks legitimate work | The rule's lifecycle badge updates; **Rollback** asks for confirmation before moving it to a safe non-blocking state |
| 3 | **Console** tab → **Active policies** → **Run audit scan** or **Reconcile exceptions** | Signed-in session (plus the workload details entered under **Admission evaluation** for the scan) | Checks existing workloads against all active policies and cleans up expired temporary exceptions | Displays an **Audit scan report** showing workloads scanned, policies evaluated, duration, and findings—or confirms expired exceptions were reconciled |
| 4 | **Console** tab → **Active policies** → **Violations / Exception** → **Resolve** | Policy row and active violation row | Closes a violation once the workload has been fixed to follow the rule | Opens the violations panel; clicking **Resolve** marks that violation as resolved |
| 5 | **Console** tab → **Violations & Exceptions** panel → **Grant exception** | **Workload ID**, **Namespace**, **Approver ID**, and **Justification (at least 10 characters)** | Allows a documented, temporary 7-day waiver for a specific workload without weakening the rule for everyone else | Saves the active exception and records who approved it |
| 6 | **Console** tab → **Admission evaluation** → **Evaluate admission** | **Namespace**, **Workload ID**, **Caller role**, and **Resource manifest JSON** (validated inline as JSON before submitting) | Lets you test whether a planned change would pass or fail the platform's stored active policies and exceptions before submitting a real release | Shows **Admission Allowed** or **Admission Denied** with counts of evaluated rules, violations, warnings, and any denial reason |
| 7 | **Settings** tab → **Enforcement** and **Evidence** | **Enforcement mode** and **Compliance evidence retention** | Documents whether violations should warn or block and how long signed compliance evidence should be kept | Saved in this browser as reference preferences |
| 8 | **History** tab | Signed-in session | Displays the live list of **Policies** fetched from the platform | Confirms currently registered policy records |

### Step 1 visual: Create a new policy

![New policy creation form inside the Policies Console](/screenshots/step-policy-1-new.png)

Look at the **New policy** card and enter the **External ID**, **Name**, **Detection pair**, and **Rule expression**, pick your **Severity** and starting **Initial state**, and click **Create policy** so every rule begins safely before blocking live work.

### Steps 2 to 6 visual: Active policies and test checks

![Active policies table and Admission evaluation card](/screenshots/step-policy-2-active.png)

Use the **Active policies** buttons (**Run audit scan**, **Reconcile exceptions**, and **Refresh**) to check running workloads and clean up expired waivers, then fill in **Namespace**, **Workload ID**, **Caller role**, and the proposed details below and click **Evaluate admission** to preview whether a change passes before release. This table looks empty here because no live backend is connected during preview capture; real policies appear once you sign in to a running platform.

### Step 7 visual: Enforcement and evidence settings

![Settings tab showing Enforcement mode and Compliance evidence retention](/screenshots/step-policy-3-settings.png)

On the **Settings** tab, choose your preferred **Enforcement mode** and enter how long to keep **Compliance evidence retention** records so your team shares a clear written expectation. As noted in the banner on this screen, these two choices are currently saved in this browser only while shared server settings are still being connected.

## Common mistakes & troubleshooting

- **Exception request fails to save:** Make sure the **Justification** is at least 10 characters long and explains both why the exception is needed and what safety measure covers the gap.
- **Audit scan shows no meaningful workload:** **Run audit scan** evaluates the **Namespace**, **Workload ID**, and **Resource manifest JSON** currently filled in inside the **Admission evaluation** card at the bottom of the screen. Fill those in first before clicking **Run audit scan**.
- **A new policy blocks too many teams at once:** Start new policies in *DRAFT* or *AUDIT* stage, run checks first, and only click **Promote to Deny** once false positives are cleared. If a live rule disrupts teams, click **Rollback** immediately.

## Real-world example

Governance lead Arun wanted to require every production workload to declare clear ownership details without surprising teams during a busy release week. He created the rule in **Draft**, moved it through **Audit** and **Warn** while running **Run audit scan** to catch missing fields early, and helped two teams resolve their violations using the preview check under **Admission evaluation**. Only one legacy tool needed extra time, so Arun granted a documented 7-day exception and safely promoted the rule to **Deny** with zero unplanned outages.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Workload checked against rules"] --> B{"Violation detected?"}
    B -->|"No"| C["Admission allowed"]
    B -->|"Yes"| D{"Rule stage set to Deny?"}
    D -->|"No"| E["Log audit finding or warning only"]
    D -->|"Yes"| F["Block launch and alert team"]
    F --> G{"Blocks many legitimate teams?"}
    G -->|"Yes"| H["Admin clicks Rollback to safe state"]
    G -->|"No"| I{"Needs short-term delay?"}
    I -->|"No"| J["Fix workload and resolve violation"]
    I -->|"Yes"| K["Grant 7-day exception with justification"]
```

## Frequently asked questions

**How can we introduce a strict company rule without breaking active projects?**
Always start in Draft or Audit mode so you can measure what would fail without stopping anyone. Advance to Warn to give teams time to fix findings, and switch to Deny only after surprises are cleared.

**How long do policy exceptions last, and who sees them?**
Exceptions granted from this screen last 7 days and require a clear justification and named approver. Expired exceptions can be cleaned up anytime with **Reconcile exceptions** so waivers never linger unnoticed.

**What should we do if an active rule accidentally blocks an urgent release?**
An administrator can click **Rollback** on that rule to immediately return it to a non-blocking state while the team investigates, or grant a narrow 7-day exception for the single affected workload instead of weakening the rule for everyone.

## Real Platform Portal screen

![Real Platform Portal screen for Automated company rules](/screenshots/portal-policy-as-code.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready to use. Policy creation, lifecycle promotion and rollback, audit scans, violation resolution, 7-day exception grants, and admission testing are live on the **Console** tab. Settings values on the **Settings** tab are currently saved in your browser only.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Organization-wide operating rules](/docs/features/platform-regime)
- [Safety checks for software packages](/docs/features/image-security)
