# Architecture Overview

VMNorth.com serves a multilingual public website and an installable Admin PWA from a shared backend. A lightweight embed connects external websites to the same chat and administration runtime.

This document intentionally describes boundaries, flows, and trade-offs without exposing private source code, credentials, host addresses, or production configuration.

## Product pages

The [Portfolio catalog](https://github.com/WenziLikes/Portfolio/blob/main/PRODUCTS.md) supplies release fields, shared React components, localized text and selected media. VMNorth provides navigation, four language routes, local support and search metadata. The build compares shared file hashes. Each store release uses its own platform metadata. VM Life stays a private preview without a public install offer.

## System Context

```mermaid
flowchart LR
    Visitor["Public visitor"] --> Public["React public app"]
    ExternalVisitor["External-site visitor"] --> Embed["Site-aware chat embed"]
    Operator["Operator"] --> Admin["Admin PWA"]

    Public --> Node["Shared Node.js server"]
    Embed --> Node
    Admin --> Node

    Node --> Postgres[("PostgreSQL")]
    Node --> Json["Inspectable JSON stores"]
    Node --> Objects["S3/R2-compatible object storage"]
    Node --> Email["Resend / SMTP"]
    Public --> GA4["Consent-gated GA4"]

    Edge["Cloudflare + Caddy"] --> Node
```

The public website loads from `vmnorth.com` and the installable admin frontend loads from `admin.vmnorth.com`. Each calls the API on its own host. Both hosts route to the same application runtime and database.

## Runtime Surfaces

### Public application

- Multilingual marketing, pricing, regional, service, contact, and portfolio routes
- Studio is the default public theme, with a dedicated homepage, localized navigation search, and shared mobile menu. Public routes use a coordinated loading animation with reduced-motion support.
- Guided project brief with server persistence and PDF-ready output
- App product, support, privacy, and privacy-choice pages
- Visitor chat, attachments, session restore, presence, typing state, and follow-up
- Consent-gated GA4 events plus selected first-party operational events

### Admin PWA

- Installable application at `admin.vmnorth.com`
- Passkey-first authentication with TOTP and one-time recovery codes for fallback
- First-admin setup shows recovery codes and verifies TOTP before registering the passkey
- Overview, multi-site inbox, briefs, portfolio, content, analytics, observability, health, metrics, release status, backups, audit, and settings workspaces
- Connected-sites registry for up to 32 websites
- Per-site chat enablement, branding, source attribution, and embed configuration

### Connected-site embed

- An asynchronous script uses a stable `siteId` or looks up the registered website origin.
- The chat interface runs in a first-party frame and refreshes its availability every 30 seconds.
- The server applies the per-site chat setting to visitor sessions. Administrators can still review saved conversations for disabled sites.

## Primary Data Flows

### Visitor chat

```mermaid
sequenceDiagram
    participant V as Visitor
    participant W as Public app or embed
    participant N as Node.js server
    participant P as PostgreSQL
    participant A as Admin PWA
    participant E as Email provider

    V->>W: Start chat with contact details
    W->>N: Create site-aware session
    N->>P: Store session and credentials
    W->>N: POST message or attachment metadata
    N->>P: Persist message and presence state
    N-->>A: SSE dashboard update
    A->>N: POST admin reply
    N->>P: Persist reply
    N-->>W: SSE visitor update
    N-->>E: Send follow-up when presence rules require it
```

SSE handles server-to-client updates; ordinary authenticated HTTP requests handle writes. This keeps mutation paths explicit and allows streams to reconnect using standard browser behavior.

### Project brief and PDF

1. The visitor answers a guided set of project questions.
2. The client submits a normalized brief to the Node.js API.
3. The server validates and sanitizes the submission.
4. The brief and delivery state are stored in an inspectable runtime document.
5. A PDF-ready brief is generated server-side for consistent sharing and review.
6. Email delivery uses Resend or SMTP fallback, and status remains visible in the admin workspace.

### Portfolio and content publishing

1. The admin edits structured portfolio or supported copy in the protected workspace.
2. The server validates the document and writes it to the appropriate JSON store.
3. Public read endpoints return only published and supported fields.
4. The React routes merge published records with localized presentation copy.

### Analytics and observability

- GA4 loads only after analytics consent and receives navigation and lead events.
- Brief, chat, and contact actions use stable event names without transmitting raw form content.
- Selected first-party page and operational events are stored locally for the admin dashboard.
- Client observability ingestion can be paused without deleting earlier metrics.
- Health and readiness endpoints report database, storage, runtime, and configuration status without returning secrets.

## Data Boundaries

| Store | Responsibility | Why it fits |
| --- | --- | --- |
| PostgreSQL | Chat sessions, messages, admin session tokens, presence, concurrent operational records | Transactional writes, concurrent access, indexed queries, cleanup |
| JSON runtime stores | Portfolio, briefs, local analytics, content overrides, connected sites, admin profile, auth metadata, audit history | Low-volume documents that benefit from inspection, versioned schemas, and direct backup |
| S3/R2-compatible storage | Chat attachment bytes | Durable object storage, lifecycle controls, separation from message metadata |
| Resend/SMTP | Brief and chat email delivery | Provider delivery plus a fallback path |
| GA4 | Consent-approved product and lead analytics | External analytics without making it the operational source of truth |

JSON storage is not treated as a replacement for a relational database. It is used only for bounded, low-contention documents. All production runtime stores require persistent storage and a tested backup policy.

## Security and Trust Boundaries

### Public boundary

- Only the edge proxy is exposed publicly; the Node.js and PostgreSQL services remain private behind it.
- Public APIs validate body size, content shape, site identity, attachment type, and authorization tokens.
- The chat widget has its own framing policy. The application resolves registered sites and enforces each site’s chat setting server-side.

### Admin boundary

- Authentication is passkey-first, with TOTP and one-time recovery codes as explicit recovery methods.
- Admin sessions use secure HTTP-only cookies and credential-version invalidation.
- State-changing requests validate same-origin context.
- Rate limits protect setup and authentication challenge creation.
- An optional IP/CIDR allowlist can restrict the admin surface.
- Auth and admin actions are written to audit logs.

### Storage and provider boundary

- Credentials and provider secrets exist only in server-side environment configuration.
- Attachment bytes are stored separately from message records.
- Public health responses expose status, not credentials.
- GA4 remains disabled until consent and does not run on the admin application.

## Architectural Decisions and Trade-offs

| Decision | Benefit | Trade-off |
| --- | --- | --- |
| Same-origin API requests on each frontend host | Browser API requests and event streams stay on the site issuing them | The shared backend coordinates releases for both frontends |
| SSE instead of WebSockets | Native browser reconnect behavior and simple proxying for primarily server-to-client updates | Client writes still require separate HTTP requests; bidirectional high-frequency traffic would need another transport |
| PostgreSQL plus JSON stores | Transactional chat data and inspectable editable documents use storage suited to their access patterns | JSON stores need single-writer discipline, schema validation, persistent mounts, and explicit backups |
| Separate Admin PWA, shared backend | Installable focused operator experience without duplicating business logic | Two frontend builds and hostnames must remain version-compatible |
| Site-aware embed | One inbox can support multiple websites with per-site controls | Origin policy, branding, and site identity must be validated carefully |
| Private source repository plus public presentation package | Reviewers get clear evidence without production internals or secrets | Public reviewers cannot independently inspect every implementation claim; sanitized evidence and private walkthroughs are therefore important |

## Delivery and Operations

The production topology uses Cloudflare at the public edge, Caddy for HTTPS and routing, a Node.js application container, PostgreSQL, persistent runtime storage, and external object/email providers where configured.

**Application CI and production monitoring run in the private source repository.** Public GitHub Actions verify [screenshots and gallery tabs](SCREENSHOTS.md) against the live pages. The private pipeline covers security audit, environment validation, linting, tests, frontend and server type checks, production builds, performance budgets, responsive/locale checks, built-server smoke checks, and scheduled production monitoring.

See [Deployment Overview](./DEPLOYMENT_OVERVIEW.md) for a sanitized release topology and recovery model.

## Public Documentation Boundary

This repository includes architecture, deployment shape, screenshots, verification snapshots, and interview-oriented summaries. It intentionally omits:

- Source code and private workflow definitions
- Production environment files and host addresses
- Credentials, cookies, passkeys, recovery codes, and provider secrets
- Customer data, conversations, databases, and logs
- Exact backup locations and incident-response access details

A private source walkthrough can be arranged for a serious technical or hiring review.
