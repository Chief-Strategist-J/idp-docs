---
title: "Live activity and health view"
summary: "Inspect logs, metrics, traces, alerts, dashboards, health diagnostics, platform probes, server agents, and mesh telemetry from one vertical-rail console."
order: 22
updated: 2027-01-01
---

# Live activity and health view

The **Observability** screen (under **Observability / Observability**) now provides a full **Console** with a vertical navigation rail covering:

- **Logs** & **Compare** — search, filter, and compare service logs across versions (with inline **Time range** and **Refresh** controls).
- **Explore** — run catalog operations across connected monitoring sources (links to **Infrastructure → Connectors → Monitoring sources** when a source is not configured yet).
- **Signals** — log fields, live SSE log tail, log sources CRUD, metrics catalog/labels/recording rules/targets/coverage, traces, and network latency/probes/DNS/errors.
- **Monitoring** — platform metrics, alerts (acknowledge/silence), PromQL/query explorer, targets, networks, cloud telemetry, coverage, recommendations, and data retention.
- **Health & Diagnostics** — service health checks, entity health & dependency impact, diagnostic investigations/root causes, and **Platform probes** (`/healthz` and `/readyz`).
- **Dashboards & Alerts** — dashboard and alert rule CRUD, validation, duplicate, and two-step delete-plan flows.
- **Servers & Agents** — host **Discovery & Apps**, **Host monitoring plans**, SSH-copied **Server logs**, **Agents & Collectors**, and **Jobs & Audit**.
- **Mesh** — service mesh observability (formerly a separate sidebar page).

Connection management for monitoring sources (Prometheus, Grafana, Loki, Tempo, Alertmanager, exporters, cloud) lives exclusively in **Infrastructure → Connectors → Monitoring sources**. Inner sub-tabs remain horizontal for readability.

## How the flow works

```mermaid
flowchart LR
    A["Open Observability console"] --> B["Logs & Compare"]
    A --> C["Explore & Signals"]
    A --> D["Monitoring & Dashboards"]
    A --> E["Health & Diagnostics (Platform probes)"]
    A --> F["Servers & Agents / Mesh"]
    C -. "Unconfigured source" .-> G["Infrastructure → Connectors → Monitoring sources"]
```

## Console tabs & step-by-step guide

Every section below sits on the vertical rail of **Observability** (`LogExplorerView`). Inner sub-tabs remain horizontal for readability.

| Step | Rail Tab / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Logs** | Signed-in session; optional **Time range**, **Services**, level chips (`ERROR`, `WARN`, `INFO`), and search text | Searches recent centralized service logs with pagination and trace ID preview | Displays matching log lines and summary counts (lines, errors, warnings, services) |
| 2 | **Compare** | Pick up to 4 services or versions (`MAX_COMPARED`) | Compares logs written while different versions were live | Shows differences side by side with expandable log lines per row |
| 3 | **Explore** | Configured monitoring source | Runs catalog operations against connected monitoring backends | Links to **Open Connectors** (**Infrastructure → Connectors → Monitoring sources**) when a source is not configured |
| 4 | **Signals** | Signed-in session | Inspects log fields, live SSE log tail, log sources CRUD, metrics catalog/labels/recording rules/targets/coverage, traces, and network latency/probes/DNS/errors | Streams or queries signal metadata |
| 5 | **Monitoring** | Signed-in session | Views platform metrics, alerts (acknowledge/silence), PromQL/query explorer, targets, networks, cloud telemetry, coverage, recommendations, and data retention | Surfaces operational status and retention controls |
| 6 | **Health & Diagnostics** | Signed-in session | Reviews service health checks, entity health & dependency impact, diagnostic investigations/root causes, and **Platform probes** (`/healthz` and `/readyz`) | Highlights failing services and platform readiness |
| 7 | **Dashboards & Alerts** | Signed-in session | Manages Grafana dashboards and alert rules (CRUD, validation, duplicate, and two-step delete-plan flows) | Keeps dashboard and alert definitions up to date |
| 8 | **Servers & Agents** | Trusted SSH server (from **Connectors → SSH servers**) | Opens **Discovery & Apps**, **Host monitoring plans**, SSH-copied **Server logs**, **Agents & Collectors**, and **Jobs & Audit** | Gives host-level visibility without leaving **Observability** (see [Direct server deployments](/docs/features/server-deployment)) |
| 9 | **Mesh** | Service mesh telemetry | Reviews service mesh observability (moved here from its former standalone sidebar page) | Shows mesh health and traffic telemetry |

## Reliability overview (API + unmounted UI card)

Backend routes and reusable frontend pieces for a unified **Reliability overview** are implemented, though **not yet mounted** in the main **Observability** console:

- **Backend routes** (mounted in `centralized-observability.overview.router.go`):
  - `GET /api/v1/observability/overview/service-status` (`observability:read`) — returns `asOf`, `windowSeconds`, `checkIntervalSeconds`, `total`, `operational`, and `services[]` (`name`, `state`: `DOWN` | `DEGRADED` | `UNKNOWN` | `OPERATIONAL`, `p95Ms`, `thresholdMs`, `samples`, `failedSamples`, `lastCheckedAt`, `checkIntervalSeconds`, `stale`). Unknown values are returned as `null`, never `0`.
  - `GET /api/v1/observability/views`, `POST /api/v1/observability/views`, `GET /api/v1/observability/views/{id}`, `PUT /api/v1/observability/views/{id}`, and `DELETE /api/v1/observability/views/{id}` (`observability:read` for reads; `observability:update` with `Idempotency-Key`, plus `If-Match` version checking on `PUT`/`DELETE`) — saved overview views supporting `scope` (`private` or `tenant`), `environment`, `cluster`, `serviceIds`, `timeRange` (`1h`, `6h`, `24h`, `7d`, `30d`), and `pinnedCards`.
- **Frontend adapter, model, and card** (`typescript-modules/src/features/centralized-observability/`):
  - `adapter/overview.adapter.ts` exposes `getServiceStatus`, `listViews`, `createView`, and `deleteView` (`PUT` replace is not wrapped yet).
  - `models/overview.model.ts` defines `ServiceStatus`, `ServiceStatusSummary`, `SavedView`, `OverviewFilter`, `TIME_RANGE_CHOICES`, `worstFirst` sorting (`DOWN` → `DEGRADED` → `UNKNOWN` → `OPERATIONAL`), and `formatMs` (renders missing values as `Unknown`).
  - `ui/service-status.card.tsx` exports `ServiceStatusCard` and `ServiceStatusBody`, displaying operational counts, worst-first state segments, and p95 latency per service. **It is not currently mounted in `LogExplorerView` or any portal page.**

## Common mistakes & troubleshooting

- **Where to connect monitoring sources:** Monitoring source connections moved out of **Observability** into **Infrastructure → Connectors → Monitoring sources**. Click **Open Connectors** from **Explore** when a source is unconfigured.
- **No `Servers & Agents` or `Mesh` tab visible:** Those vertical-rail tabs render only when the portal supplies host or mesh panels to `LogExplorerView`.
- **Logs show unavailable or empty:** Confirm you are signed in via the top-right **Sign in** button and widen **Time range**. If **Logs** still shows an error, ask your platform team to verify the monitoring service is running.
- **Where is the Service status card or saved views UI?** The backend endpoints and `ServiceStatusCard` component exist in code, but neither the card nor a saved-views editor is mounted in the portal shell yet.

## Real-world example

When customer support reported sporadic sign-in delays on Tuesday morning, shift lead Taylor opened **Observability → Logs**, narrowed the **Time range**, and filtered by `ERROR` to confirm whether failures spiked. She then switched to **Compare** to diff the current release window against the previous version, checked **Health & Diagnostics → Platform probes** to verify `/healthz` and `/readyz`, and jumped to **Servers & Agents → Server logs** to inspect SSH-copied container output on the affected host.

## What happens if something pauses or needs review?

```mermaid
flowchart TD
    A["Open Observability console"] --> B{"Signed in to the portal?"}
    B -->|"No"| E["Sign in and retry"]
    E --> A
    B -->|"Yes"| C{"Monitoring source configured?"}
    C -->|"No"| D["Click Open Connectors (Infrastructure → Connectors → Monitoring sources)"]
    C -->|"Yes"| F["Inspect Logs, Compare, Signals, Monitoring, or Health & Diagnostics"]
    F --> G{"Deeper reliability score needed?"}
    G -->|"No"| H["Share findings with team"]
    G -->|"Yes"| I["Open Service Level Objectives screen"]
```

## Frequently asked questions

**Where do I check platform `/healthz` and `/readyz` probes now?**
They moved under **Observability → Health & Diagnostics → Platform probes**.

**Where do I configure Prometheus, Grafana, Loki, Tempo, Alertmanager, exporters, or cloud monitoring sources?**
Exclusively under **Infrastructure → Connectors → Monitoring sources** (reachable directly from **Explore → Open Connectors**).

**Are saved overview views and the Service status card live in the UI?**
No. Their backend API routes (`/api/v1/observability/views`, `/api/v1/observability/overview/service-status`) and reusable frontend files (`overview.adapter.ts`, `overview.model.ts`, `service-status.card.tsx`) are implemented, but not yet mounted into the **Observability** screen.

## Real Platform Portal screen

![Real Platform Portal screen for Live activity and health view](/screenshots/portal-centralized-observability.png)

> Preview captured in signed-out mode before the vertical-rail console reorganization. Sign in inside the portal to view live records.

## Current status

**Shipped (vertical-rail console):** **Logs**, **Compare**, **Explore**, **Signals**, **Monitoring**, **Health & Diagnostics** (including **Platform probes**), **Dashboards & Alerts**, **Servers & Agents**, and **Mesh**, with monitoring source connections centralized in **Infrastructure → Connectors → Monitoring sources**.

**Backend + component ready (not yet mounted):** Reliability overview **Service status** card (`service-status.card.tsx`) and saved views API (`/api/v1/observability/views`, without a UI screen or `PUT` adapter helper yet).

## Related guides

- [Platform overview](/docs/guides/architecture)
- [Service reliability goals](/docs/features/slo-management)
- [Outage and alert coordination](/docs/features/incident-management)
