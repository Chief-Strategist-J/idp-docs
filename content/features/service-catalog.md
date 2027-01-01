---
title: "Service Directory"
summary: "Register every service with an owner, manage custom web addresses and domain records, and link verified domains to your entry points."
order: 13
updated: 2027-01-01
---

# Service Directory

The **Service catalog** screen (under **Developer Experience / Service catalog**) is your organization's single directory of running software. On this screen you can browse and filter every registered service, add new services with an accountable owner, and manage custom web addresses, ownership checks, address-book records, and public entry-point connections.

## How the flow works

```mermaid
flowchart LR
    A["Open Service catalog"] --> B["Browse or filter services"]
    B --> C["Register a new service"]
    C --> D["Add a custom domain"]
    D --> E["Verify domain ownership"]
    E --> F["Attach gateway and manage records"]
```

## Step-by-step guide

| Step | Screen / Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Console** tab → **Services** section → **Filter services** or **Refresh** | Keyword (name or ID) if searching | Lets you find an existing service and confirm who owns it before adding a duplicate | The list updates to show matching services with their tenant, owner, lifecycle stage, and status |
| 2 | **Console** tab → **Register a service** → **Register** | **Service ID**, **Display name**, **Owner email**, and **Stage** (*Production*, *Staging*, *Experimental*, or *Deprecated*) | Establishes clear ownership and a consistent name across platform dashboards | The service is saved and appears in the **Services** table |
| 3 | **Console** tab → **Domains and DNS** → **DNS settings** → **Save DNS settings** *(administrator only)* | **Provider requests per second**, **Route 53 signing region**, **Recheck after (seconds)**, and **Records per check** | Web-address records cannot be updated until these safety limits are configured | The warning banner clears and teams can safely manage domain records |
| 4 | **Console** tab → **Domains and DNS** → **Add a domain** → **Add domain** | **Hostname**, **Environment**, optional **Application ID**, **Target port**, **DNS provider** (*AWS Route 53*, *Google Cloud DNS*, or *Managed by Terraform*), **DNS zone**, **Cloud connection** (if not managed by Terraform), plus **Primary domain** and **Redirect HTTP to HTTPS** options | Links a friendly web address to your running application and tells the platform which provider holds its records | The new domain appears in the **Domain** selector ready for verification |
| 5 | **Console** tab → **Domains and DNS** → pick a **Domain** → **Verify ownership** | The verification note shown inside the domain details panel | Confirms your organization controls the web address before traffic or certificates are attached | Once confirmed, the domain status updates and certificate status refreshes |
| 6 | **Console** tab → **Domains and DNS** → **Gateway ID** → **Attach** (or **Detach**) | Identifier of the mesh gateway serving traffic | Connects the verified web address to the right entry point for incoming visitors | Visitors reaching that web address are routed to your gateway |
| 7 | **Console** tab → **Domains and DNS** → domain records table → **Add record** / **Edit** / **Delete** | Record **Type** (*A*, *AAAA*, *CNAME*, or *TXT*), **Name**, **TTL (seconds)**, and **Values** (or click **Fill verification record** to pre-fill the ownership check) | Keeps address-book records aligned with where your service runs | Record changes are saved and tracked until confirmed; records managed by Terraform must be changed in your Terraform setup instead |
| 8 | **Settings** tab → **Owner required** | On or off preference | Lets you decide whether registrations missing an owning team are rejected | Saved in this browser so your team remembers the agreed policy |
| 9 | **History** tab | Sign in if prompted | Shows the live list of registered **Services** pulled directly from the platform | Displays current catalog entries for review |

### Steps 1 and 2 visual: Browse existing services and register a new one

![Service catalog Console showing the Services list and Register a service form](/screenshots/step-catalog-1-console.png)

Type a name into **Filter services** or click **Refresh** to check whether a service is already listed, then fill in **Service ID**, **Display name**, **Owner email**, and **Stage** and click **Register** so every piece of software has a clear accountable owner. No records are shown here because no live backend is connected during preview capture; real services appear once you sign in to a running platform.

### Steps 3 to 7 visual: Configure domain safety limits and add a custom web address

![Domains and DNS section showing DNS settings and Add a domain form](/screenshots/step-catalog-2-domains.png)

Have an administrator fill in **DNS settings** and click **Save DNS settings** first to clear the yellow warning notice, then complete **Add a domain** with your **Hostname**, **Environment**, **Target port**, **DNS provider**, **DNS zone**, and **Cloud connection** and click **Add domain** to attach a friendly web address. Keeping **Redirect HTTP to HTTPS** turned on helps protect visitors automatically with secure connections.

## Common mistakes & troubleshooting

- **Unable to change domain records:** Check the **DNS settings** form inside **Domains and DNS**. If a yellow notice says no settings exist yet, ask a platform administrator to fill in and click **Save DNS settings** first.
- **Cannot edit records for a Terraform-managed domain:** Domains whose **DNS provider** is *Managed by Terraform* are read-only in the portal. Update those records directly in your Terraform workflow so automated setups stay consistent.
- **Register or Add domain button is disabled:** Sign in using the top-right **Sign in** button first; registering services and changing domains require an active signed-in session.

## Real-world example

When the customer support team launched a new self-service portal, product lead Nina opened **Service catalog** to register the service with her team's owner email in Production stage. A platform administrator saved the **DNS settings** guardrails once, after which Nina added the custom web address with **Redirect HTTP to HTTPS** turned on, verified ownership, and attached the gateway. In less than an afternoon, the new portal had a verified address and a clear owner listed for everyone in the company to find.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Add service or custom domain"] --> B{"DNS safety limits configured?"}
    B -->|"No"| C["Pause until admin saves DNS settings"]
    C --> D["Admin completes safety settings"]
    D --> E["Continue adding domain"]
    B -->|"Yes"| E
    E --> F{"Managed by Terraform?"}
    F -->|"Yes"| G["Records read-only; update in Terraform"]
    F -->|"No"| H{"Ownership check verified?"}
    H -->|"No"| I["Add verification record and re-check"]
    I --> H
    H -->|"Yes"| J["Attach gateway and serve secure traffic"]
```

## Frequently asked questions

**Why can we not edit address-book records directly for some domains?**
Domains marked as Managed by Terraform are controlled outside the portal to prevent conflicting changes. Update those records inside your Terraform workflow so automated setups stay consistent.

**What does Redirect HTTP to HTTPS protect our customers from?**
It automatically sends anyone typing an unencrypted web address to the secure version of your site. Keeping it enabled ensures visitor traffic stays protected by default.

**Who should we list as the owner email when registering a new service?**
Use a shared team email or group address rather than a single person's inbox. That way incident responders and managers can always reach an active owner even when someone is on vacation or changes roles.

## Real Platform Portal screen

![Real Platform Portal screen for Service Directory](/screenshots/portal-service-catalog.png)

> Preview shown in signed-out mode so no private data is exposed. Sign in inside the portal to view live records.

## Current status

Ready to use. Service registration, custom web addresses, ownership verification, gateway linking, and record management are live in the **Console** tab. The backend also exposes `ListServicesByOwner` and `ReassignServiceOwner` (`service-catalog.ownership.service.go`) to support member offboarding handover checks in **Identity**. The **Owner required** option on the **Settings** tab is currently stored in your browser only.

## Related guides

- [Quick start guide](/docs/guides/quick-start)
- [Controlled Blueprint Library](/docs/features/service-templates)
- [Traffic Switch & Web Paths](/docs/features/routing)
- [Spending and cost tracking](/docs/features/cost-allocation)
