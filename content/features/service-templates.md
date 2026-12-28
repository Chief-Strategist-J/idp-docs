---
title: "Controlled Blueprint Library"
summary: "Browse approved service blueprints, review blueprint lineage, and set your team's upgrade deadline target."
order: 14
updated: 2026-12-28
---

# Controlled Blueprint Library

The **Service templates** screen (under **Developer Experience / Service templates**) helps teams start new services from approved architectural blueprints and keep track of which services came from each blueprint. Today this screen does not have an interactive creation console yet; instead, it lets you inspect live **Templates** and **Lineage** records, record your team's **Template upgrade deadline** target, and check overall readiness.

## How the flow works

```mermaid
flowchart LR
    A["Open Service templates"] --> B["Check readiness timeline"]
    B --> C["Open History tab"]
    C --> D["Inspect Templates and Lineage"]
    B --> E["Open Settings tab"]
    E --> F["Set Template upgrade deadline"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | Top status banner on **Service templates** | Signed-in session | Shows whether the platform is answering, whether templates already exist, and whether settings have been decided | Highlights the next setup action if anything is missing or needs attention |
| 2 | **History** tab → **Templates** and **Lineage** | Sign in if prompted | Lets you review every approved starting blueprint currently registered and see which existing services were created from which blueprint version | Displays live **Templates** and **Lineage** lists fetched from the platform |
| 3 | **Settings** tab → **Upgrades** → **Template upgrade deadline** | Your team's target turnaround duration for reviewing and merging automated blueprint upgrade requests | Establishes how quickly teams are expected to adopt security and standard improvements when blueprints are updated | Saved in this browser until shared settings storage is enabled |
| 4 | **Create & Run** tab | No extra input needed | Walks you through the recommended checklist for using this feature | Guides you straight back to the readiness steps and live records |

## Common mistakes & troubleshooting

- **No Console tab is visible:** That is expected today. **Service templates** currently provides live read-only views under **History** (**Templates** and **Lineage**) plus **Settings** and **Create & Run**—not an interactive form to publish templates from the portal.
- **History shows no records or prompts to sign in:** Click **Sign in** in the top bar first. If the **Templates** or **Lineage** lists remain empty, no blueprints have been published for your organization yet.
- **Settings do not appear for teammates on another computer:** Values entered under **Settings** on this page are currently saved in your browser only, so coordinate your team's **Template upgrade deadline** outside the browser as well.

## Real-world example

Before approving a new internal reporting tool, engineering manager Chris wanted to confirm it started from a vetted company blueprint rather than a copy-pasted starter project. He opened **Service templates**, reviewed the **Templates** and **Lineage** lists on the **History** tab, and verified which older services still traced back to an outdated blueprint version. That gave the team a clear upgrade priority list and a shared **Template upgrade deadline** target to discuss during planning.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Open Service templates screen"] --> B{"Signed in and platform responding?"}
    B -->|"No"| C["Sign in or check top status banner"]
    C --> A
    B -->|"Yes"| D{"Templates and Lineage listed?"}
    D -->|"No"| E["Ask platform team to publish blueprints"]
    D -->|"Yes"| F{"Service using older blueprint version?"}
    F -->|"No"| G["No upgrade action required"]
    F -->|"Yes"| H["Review upgrade deadline target"]
    H --> I["Schedule upgrade with owning team"]
```

## Frequently asked questions

**Why can I not create or publish a new blueprint directly from this screen?**
Today this screen focuses on read-only visibility into **Templates** and **Lineage** plus readiness checks. New blueprints are published outside the portal until an interactive management console is added.

**What does Lineage actually show a manager or team lead?**
Lineage links each running service back to the exact blueprint version it started from. That makes it easy to spot which teams need attention whenever a security or reliability standard changes.

**If I update the Template upgrade deadline here, will teammates see automatic reminders?**
No. That target is currently saved only in your own browser, so share the agreed turnaround time in your team handbook or planning board as well.

## Real Platform Portal screen

![Real Platform Portal screen for Controlled Blueprint Library](/screenshots/portal-service-templates.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Partially available in the portal. Live **Templates** and **Lineage** reading is active on the **History** tab, while an interactive management console and shared settings storage are not yet built on this screen.

## Related guides

- [Quick start guide](/docs/guides/quick-start)
- [Service Directory](/docs/features/service-catalog)
- [Code Home Connections](/docs/features/source-control-integration)
- [Permanent activity log](/docs/features/platform-audit-trail)
