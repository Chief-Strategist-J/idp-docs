---
title: "Permanent activity log"
summary: "Search and review the tamper-evident, append-only record of sensitive platform actions, filter by retention tier, and confirm personal data redaction."
order: 21
updated: 2026-12-28
---

# Permanent activity log

The **Audit trail** screen (under **Governance / Audit trail**) is your organization's permanent, uneditable record book. Every significant action—who did what, against which resource, when it happened, and whether it succeeded, failed, or was denied—is added to an immutable ledger so compliance teams, auditors, and incident responders always have trustworthy evidence.

## How the flow works

```mermaid
flowchart LR
    A["Open Audit trail Console"] --> B["Load immutable ledger events"]
    B --> C["Filter by keyword or Tier"]
    C --> D["Inspect actor, action, target, and outcome"]
    D --> E["Confirm redaction status and load more"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → **Append-only ledger** → **Refresh** | Signed-in session | Fetches the newest permanent records and confirms the ledger is marked *Immutable* | Updates the **Events loaded** badge and refreshes the table below |
| 2 | **Console** tab → **Audit events** → **Filter events** | Keyword such as an actor name, action verb, resource, event type, or outcome (*success*, *failure*, or *denied*) | Quickly narrows a long activity history to the exact person or change you are investigating | Filters the currently loaded records instantly |
| 3 | **Console** tab → **Audit events** → **Tier** | *All tiers*, *Tier 0*, or *Tier 1* | Focuses your review on the most critical retention tier when preparing audits or checking sensitive actions | Shows only events matching the selected retention tier |
| 4 | **Console** tab → **Audit events** table | No extra input needed | Lets you inspect **Type**, **Tier**, **Actor**, **Action**, **Target**, **Outcome** (green *success*, red *failure*, orange *denied*), **Personally Identifiable Information Redacted** (*Redacted* or *Clean*), and **Time** | Gives a clear, tamper-evident timeline ready for review |
| 5 | **Console** tab → **Load more** | Click if visible below the table | Retrieves older pages of audit history beyond the initial batch | Appends additional historical events to the table |
| 6 | **Settings** tab → **Retention** → **Audit record retention period** | Minimum retention period agreed by your organization | Records how long audit history should remain searchable for compliance | Saved in this browser only |
| 7 | **History** tab | Signed-in session | Shows the live **Audit events** count and raw summary directly from the platform | Confirms the ledger is answering normally |

## Common mistakes & troubleshooting

- **Cannot find an older event with the filter box:** **Filter events** searches only the events currently loaded in your browser. Click **Load more** at the bottom of the table to bring in older records before filtering again.
- **Trying to edit or delete a mistaken entry:** Records in the **Append-only ledger** are permanently immutable by design—no user can alter or remove them. If an action was taken in error, perform the corrective action and both entries will remain visible for accountability.
- **Empty table after opening the page:** Make sure you are signed in and click **Refresh**. If no events appear, no auditable actions have been recorded for your organization yet.

## Real-world example

During a yearly customer security questionnaire, compliance analyst Devon needed proof of every sensitive permission change from the previous quarter. He opened **Audit trail**, clicked **Load more** to bring in older history, filtered to **Tier 0** and the service name, and immediately verified actor names, timestamps, and outcomes. Seeing the personal-data redaction column clearly marked gave the customer's auditor confidence without exposing private user details.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Review permanent audit event"] --> B{"Found in currently loaded page?"}
    B -->|"No"| C["Click Load more for older history"]
    C --> A
    B -->|"Yes"| D{"Outcome shows failure or denied?"}
    D -->|"No"| E["Keep as normal evidence record"]
    D -->|"Yes"| F{"Expected mistake or suspicious activity?"}
    F -->|"Expected mistake"| G["Perform corrective action as new entry"]
    F -->|"Suspicious"| H["Escalate timeline to security review"]
    G --> I["Original and new entries remain permanent"]
    H --> I
```

## Frequently asked questions

**Can an administrator edit or delete an entry if someone made a typo or mistake?**
No. Every entry in the append-only ledger is permanent and tamper-evident so auditors can trust the history. If a mistake happened, perform the corrective action and both records will remain visible in order.

**What does the Personally Identifiable Information Redacted column tell me?**
It confirms whether sensitive personal details were stripped from the log entry before storage. That allows reviewers to investigate who took an action without accidentally viewing private customer data.

**Why did my keyword search miss a change I know happened last month?**
The filter box only searches entries already loaded on your screen. Click **Load more** below the table to bring older history into view, then enter your keyword again.

## Real Platform Portal screen

![Real Platform Portal screen for Permanent activity log](/screenshots/portal-platform-audit-trail.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready to use. Viewing, filtering by keyword or tier, checking personal data redaction badges, and paging through immutable audit events are live on the **Console** tab. The **Audit record retention period** field on the **Settings** tab is currently saved in your browser only.

## Related guides

- [Security overview](/docs/guides/security-model)
- [Safe storage for passwords and keys](/docs/features/secrets-management)
- [Access permissions](/docs/features/role-based-access-control)
