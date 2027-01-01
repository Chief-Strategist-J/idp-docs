---
title: "Direct Server Deployments"
summary: "Connect your own Linux servers over SSH, set up Docker and a web server, issue HTTPS certificates, manage DNS records, and publish or roll back apps."
order: 28
updated: 2027-01-01
---

# Direct Server Deployments

Direct server deployments are organized into three dedicated portal pages—no duplicate screens:

- **Connect & configure hosts:** **Infrastructure → Connectors → SSH servers** (add servers, confirm host fingerprints, run Docker/k3s/web-server setup, rotate SSH keys, test SSH, validate host keys, reconnect/disconnect, and adopt agent containers).
- **Deploy & manage apps:** **Delivery → Deployments → SSH servers** (choose a trusted server, deploy a commit or image, view deploy/runtime logs, manage DNS/HTTPS certificates, roll back, or remove apps). Legacy `#server-deployment` links redirect straight here.
- **Observe & operate hosts:** **Observability → Servers & Agents** (**Discovery & Apps**, **Host monitoring plans**, **Server logs**, **Agents & Collectors**, and **Jobs & Audit**).

> **Status:** Core server registration, trust-on-confirm SSH setup, selectable web servers (`nginx`, `apache`, `traefik`, `caddy`, `haproxy`, `envoy`, `lighttpd`, `none`), optional **Kubernetes (k3s)** setup, commit-archive builds, built-image deploys, tenant **Server settings**, HTTPS certificates, DNS records, logs, rollback, discovery/inventory, monitoring plans, agents/collectors, jobs/audit, and SSH-copied server log collection are wired in the frontend. The standalone **Server deployments** sidebar entry and **Network configuration** toggle have been removed in favor of the three pages above. No portal screenshot exists yet for these updated screens.

## How the flow works

```mermaid
flowchart LR
    A["Add server and SSH key"] --> B["Confirm host fingerprint"]
    B --> C["Set up server (Docker + web server)"]
    C --> D["Deploy commit or built image"]
    D --> E["Optional DNS record and HTTPS cert"]
    E --> F["Live app with logs and rollback"]
```

## Two deployment options

When you publish an app to a trusted server, you can choose between two ways to supply the software:

| Option | How it works | When to use it |
| --- | --- | --- |
| **Commit (`commit`)** | Downloads only the repository commit archive, uploads it to the server, unpacks it, and runs `docker build` remotely. Git credentials never leave the platform. | Quick direct deploys from a connected repository and commit. |
| **Built image (`image`)** | Streams an already-built image from a platform deployment run that passed every gate and reached `READY` (digest verified after `docker load`), or pulls a tagged/digested image reference directly on the server. | Reusing a verified build from **Deployments** (requires **Keep built images** enabled in deployment settings) or running a pre-built image. |

## Step-by-step guide

Every action on this page follows a strict safety order so no secret key is ever offered to an unverified machine and a broken update never knocks down a working app.

| Step | Screen / Section / Action | Information you need | Why it is needed | What happens next |
| --- | --- | --- | --- | --- |
| 1 | **Infrastructure → Connectors → SSH servers → Add a server** (opens as a full page) | **Name** (lowercase letters, digits, hyphens), **IP address or hostname**, **SSH port** (default `22`), **User** (Linux user with `root` or passwordless `sudo`), unencrypted **Private key**, and optional checkboxes under **What should be done on this server?** (**See what is running**, **Collect logs**, **Set up for deployments**). | Stores your SSH key encrypted in the vault (never shown again), saves your pending trust actions (`discover_on_trust`, `set_up_on_trust`, `collect_logs`), and probes the server's public host key without sending your credential. | The server appears with a **Confirm fingerprint** badge and its SHA-256 fingerprint. |
| 2 | **Servers → Confirm fingerprint** | Compare the displayed fingerprint with `ssh-keygen -lf /etc/ssh/ssh_host_*_key.pub` on your server, then click **It matches**. If **Set up for deployments** was ticked, the modal warns that Docker and a web server will be installed and restarted. | Prevents sending your private key to an imposter or changed server. All future SSH connections pin this exact host key. | Marks the server trusted, clears pending `discover_on_trust` / `set_up_on_trust` flags, runs initial readiness checks, and executes any queued discovery or setup. |
| 3 | **Servers → Web server → Set up server** (and **Rotate SSH key**) | Pick a **Web server** (and optionally toggle **Install Kubernetes (k3s)**), then confirm **Set up**. To replace a key later, expand **Rotate SSH key** (`ServerCredentialsPanel`), enter the write-only **New SSH private key**, click **Validate key**, and confirm **Rotate key**. | Installs `docker.io`, `certbot`, `openssl`, `tar`, `curl`, and the chosen web server packages on Ubuntu/Debian hosts, writes renewal hooks, and migrates any live sites safely. | Opens a live **Setup history** run (`RUNNING` → `SUCCEEDED` or `FAILED`). The old web server stays running until the new config validates. |
| 4 | **Deploy to a server → Deploy** | **Server** (trusted only), **Repository**, **Commit**, **Application name**, **Port the application listens on**, optional **Hostname for the URL** (empty uses the server address), and optional **Dockerfile path** (default `Dockerfile`). | Tells the platform what to build, which port the app uses, and where visitors will reach it. | Starts a release (`DEPLOYING` → `LIVE` or `FAILED`), checks startup health, switches the web server site atomically, and removes the old container only after the new release is live. |
| 5 | **App card → Manage** (updates, logs & rollback) | Choose **What to deploy** (`commit` or `image` with **Deployment ID of the built image**), click **Deploy**, **Show application logs**, **Deploy log**, or **Roll back** on any `SUPERSEDED` release. | Lets you ship updates, read live runtime logs (up to the configured line tail), inspect full step-by-step release logs, or restore a previous live release. | Rollback reuses the previous release's stored image/source metadata while keeping the current version live until the restored version passes checks. |
| 6 | **App card → Manage → Certificate & DNS record** | For **DNS record**: **DNS provider** (`ROUTE53` or `CLOUD_DNS`), **DNS zone**, **Cloud connection**, and **TTL (seconds)**. For **Certificate**: click **Issue or renew certificate**. | Automates pointing your hostname at the server and switches the site to HTTPS with Let's Encrypt (`certbot` standalone over loopback port `8089`). | **DNS record** moves through `NOT_CONFIGURED`, `PENDING`, `ACTIVE`, `MISSING`, or `CONFLICT`. **Certificate** moves through `NONE`, `ACTIVE`, `EXPIRING`, `EXPIRED`, or `FAILED`, with automatic renewal reload hooks. |
| 7 | **Server settings** | Tenant overrides for `acme_directory_url`, `acme_email`, `acme_http_port`, `cert_alert_window_days`, `log_retention_hours` (**Keep server logs (hours)**), and `traefik_image`, plus **Reset to defaults**. | Lets each team customize certificate authority, contact email, challenge port, expiry alert window, copied log retention, and Traefik image without editing platform-wide config. | Uses version checking to prevent conflicting edits. `acme_http_port` cannot be changed while certificates exist for the tenant. |

## Host observability, logs & error triage

Under **Observability → Servers & Agents** (`ServerObservabilityPanel`), five horizontal tabs organize day-2 host operations for trusted servers:

- **Discovery & Apps** — shows server discovery/inventory alongside the **Server applications** table (`ServerApplicationsPanel`), grouped by status (`Running`, `Stopped`, `Other`) with **Log lines per hour** sparkbars and **Error lines** counts for containers (system services share the system journal).
  - Expanding a row opens **Application detail** (`ServerApplicationDetail`): **Runtime** (technology, ports, processes), **Log sources and dependencies**, **Health checks**, and an **Add health check** form with **Validate check**.
  - Below the table, **Top errors** (`ServerTopErrors`) groups error lines matching `\m(error|fatal|panic|exception)` with numbers normalized as `#`; expanding an issue loads matching lines from the kept log copy.
- **Host monitoring plans** — manages host monitoring configuration (`MonitoringPanel`).
- **Server logs** — toggles **Collect logs** (`collect_logs` on `server_deployment.servers`, copied over SSH without installing an agent) and mounts `ServerLogs` with a **From** container filter, **Contains** search box, **Show**, and **Load older** cursor pagination.
- **Agents & Collectors** — inspects and manages agents/collectors (`AgentsCollectorsPanel`).
- **Jobs & Audit** — reviews operational jobs and audit entries (`JobsAuditPanel`).

### Log collection backend, migrations & config

- **Migrations:**
  - `20270101120000_add_server_log_collection.up.sql` adds `collect_logs BOOLEAN NOT NULL DEFAULT false` on `server_deployment.servers`, creates `server_deployment.server_logs` (`tenant_id`, `id`, `server_id`, `source`, `logged_at`, `line`) with RLS (`server_logs_tenant_isolation`) and `server_logs_time_idx`, and grants `svc_platform_worker` read access to `(tenant_id, id)` on `server_deployment.servers` under the `servers_platform_read` policy (`app.statement_scope = 'platform'`).
  - `20270101130000_add_server_trust_actions.up.sql` adds `discover_on_trust` and `set_up_on_trust` (`BOOLEAN NOT NULL DEFAULT false`) on `server_deployment.servers` and `stderr BOOLEAN NOT NULL DEFAULT false` on `server_deployment.server_logs`.
- **Endpoints (`server-deployment.logs.router.go`):** Both endpoints require `infrastructure:write` because copied logs can contain secrets or personal data.
  - `GET /api/v1/server-deployment/servers/{id}/logs` — optional query params `source`, `q`, `cursor`; returns `items`, `nextCursor`, and `sources`.
  - `GET /api/v1/server-deployment/servers/{id}/logs/summary` — returns `since`, `sources` (hourly line/error counts), `topErrors`, and `errorGroups`.
- **Config defaults (`config/default.yaml` under `server_deployment`):**
  - `log_retention_hours: 3` (tenant-overridable in **Server settings** as **Keep server logs (hours)**).
  - `log_poll_seconds: 30` (controls how often the platform polls servers that opted in to `collect_logs`).

## Supported web servers and runtimes

| Choice | Status in codebase | How it runs | Notes |
| --- | --- | --- | --- |
| **nginx** | Committed (`5a56a4ba`) | System package (`nginx`) | Per-app config under `/etc/nginx/conf.d`; validated with `nginx -t` before reload. |
| **apache** | Committed (`5a56a4ba`) | System package (`apache2`) | Default web server in `config/default.yaml` (`default_web_server: "apache"`). Per-app config under `/etc/apache2/sites-enabled`; enables `proxy`, `proxy_http`, `headers`, and `ssl`. |
| **traefik** | Committed (`5a56a4ba`) | Docker container (`idp-traefik`) | Watches `/etc/idp-traefik` for per-app YAML files automatically; no reload command needed. |
| **caddy**, **haproxy**, **envoy** | Committed (`59ca8342`, untested) | Docker container (`idp-<name>`) | Share one rendered config file containing all live sites on the server; validated in a temporary container before switching. |
| **lighttpd** | Committed (`59ca8342`, untested) | System package (`lighttpd`) | Shares one rendered config file (`/etc/lighttpd/conf-enabled/idp.conf`). Cannot be used with **k3s** because no official container image is configured. |
| **none** | Committed (`59ca8342`, untested) | No proxy | Publishes the container port directly on the server address. |
| **Kubernetes (k3s)** | Committed (`59ca8342`, untested) | Optional toggle on setup (`Install Kubernetes (k3s)`) | Installs pinned `k3s` with built-in Traefik disabled and loopback-bound NodePorts, imports Docker images directly into k3s containerd (`docker save \| k3s ctr images import -`), and runs the chosen web server as a host-network pod. |

## Real-world example

A small team wants to run a customer status page on an existing Ubuntu cloud machine they already pay for. In **Infrastructure → Connectors → SSH servers**, an operator adds the server with an unencrypted deploy key, verifies the SHA-256 host fingerprint directly on the machine, and runs **Set up server** with `apache`. Once **Setup history** reports `SUCCEEDED`, she switches to **Delivery → Deployments → SSH servers**, deploys the repo's approved commit, saves a `ROUTE53` DNS record pointing `status.example.com` at the server, and clicks **Issue or renew certificate**. Visitors get HTTPS immediately; live host inventory, agents, and SSH-copied logs live under **Observability → Servers & Agents**. When a later update starts slowly, the team opens **Manage → Roll back** on the previous `SUPERSEDED` release to switch back cleanly.

## What happens if something fails?

```mermaid
flowchart TD
    S["Start deploy or server setup"] --> T{"Host fingerprint confirmed?"}
    T -->|"No"| B["Blocked — confirm fingerprint before any SSH login"]
    B --> S
    T -->|"Yes"| C{"Build, pull, or image send succeeded?"}
    C -->|"No"| F1["Release marked FAILED — live app stays untouched"]
    C -->|"Yes"| H{"New container or pod healthy?"}
    H -->|"No"| F2["New container removed — previous version keeps serving"]
    H -->|"Yes"| W{"Web server config valid and reloaded?"}
    W -->|"No"| F3["Previous config restored and reloaded — release FAILED"]
    W -->|"Yes"| L["Promoted to LIVE — old container removed"]
```

## Safety protections built in

- **Trust-on-confirm host keys:** The initial probe stops during key exchange so your private key is never offered to an untrusted host. Every later connection pins that stored key.
- **Address screening:** After DNS lookup, loopback, unspecified, multicast, and link-local addresses are refused by default (`allow_loopback_hosts: false`) so tenants cannot probe the platform host or cloud metadata.
- **Vaulted credentials:** Private keys are accepted only on server creation, stored encrypted through the **Encrypted vault** (`secrets-management`), zeroized in memory after use, and never returned by any API or written to logs.
- **No Git tokens on remote hosts:** For commit builds, the platform downloads the archive internally and streams only the source tarball over SSH.
- **Hands-off DNS ownership:** The platform records ownership before calling the DNS provider and refuses to overwrite or delete records it did not create. If a record is edited externally, its status becomes `CONFLICT`.
- **Safe removal:** Deleting a server requires removing its applications first. Deleting an app cleans up its web server site, containers/pods, images, certificate, and platform-owned DNS record.
- **Strict isolation:** All database tables (`servers`, `apps`, `releases`, `outbox_events`, `setup_runs`, `settings`, and `server_logs`) enforce PostgreSQL row-level security, and every API write — plus reading SSH-copied logs (`/logs`, `/logs/summary`) — requires `infrastructure:write` permission, with an `Idempotency-Key` header on `POST`. The platform log collector worker reads only `(tenant_id, id)` from `servers` via the scoped `servers_platform_read` policy.

## Current limitations & troubleshooting

- **Ubuntu and Debian only:** Automated package installation currently configures `apt-get` for `ubuntu` and `debian` (`server_deployment.os_families` in `config/default.yaml`). Other Linux distributions fail setup with an unsupported OS message.
- **Passphrase-protected keys rejected:** Only unencrypted PEM or OpenSSH private keys are accepted.
- **Missing built image on build host:** Deploying a platform build run (`source: image`) requires the run to be `READY` and the image to still exist on the build host (enable **Keep built images** in **Deployments** settings and rebuild if needed).
- **Certificate issuance rejected (`HOSTNAME_NOT_POINTED`):** The hostname must be a DNS name (not a raw IP) that already resolves to the server's address, and a web server must already be set up on that server.
- **DNS record shows `CONFLICT` or `PENDING`:** `CONFLICT` means someone modified the record outside the platform; `PENDING` means the record exists at the provider but DNS propagation has not yet resolved to the server.
- **Validation quirk on `log_retention_hours`:** In `server-deployment.settings.rules.go`, `log_retention_hours` is currently bounded by `maxWindowDays` (the max day count for `time.Duration`), rather than a dedicated hour limit.
- **No screenshot yet:** A portal screenshot (`portal-server-deployment.png`) has not been captured yet. Add one after verifying the portal UI.

## Related guides

- [Platform architecture overview](/docs/guides/architecture)
- [How a release goes live](/docs/guides/deployment-pipeline)
- [Safety, access, and trust](/docs/guides/security-model)
- [Managed App Hosting](/docs/features/kubernetes-workload-provisioning)
- [Encrypted vault](/docs/features/secrets-management)
- [Service directory](/docs/features/service-catalog)
