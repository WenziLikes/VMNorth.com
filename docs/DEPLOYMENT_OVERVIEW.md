# Deployment Overview

This is a sanitized description of the VMNorth.com production delivery model. It explains topology, release gates, persistence, and recovery without publishing credentials, server addresses, private workflow files, or operator access instructions.

## Public Topology

```text
vmnorth.com / admin.vmnorth.com
              |
              v
      Cloudflare DNS/proxy/WAF
              |
              v
        Caddy HTTPS routing
              |
              v
       Node.js application
          |           |
          v           v
     PostgreSQL   Persistent JSON stores
          |
          +---- S3/R2 attachment storage
          +---- Resend or SMTP email
          +---- Consent-gated GA4
```

- `vmnorth.com` serves the public application and API.
- `admin.vmnorth.com` serves the installable Admin PWA and uses the same protected API.
- Connected websites load a small first-party embed from `vmnorth.com` and are validated against the connected-sites registry.
- Caddy is the only service that routes public HTTP traffic to the application network.
- The Node.js and PostgreSQL services are not exposed directly to the internet.

## Runtime Responsibilities

| Component | Responsibility |
| --- | --- |
| Cloudflare | DNS, proxying, edge controls, and public traffic filtering |
| Caddy | TLS termination, hostname routing, and reverse proxying |
| Node.js container | Static frontend delivery, APIs, authentication, SSE, email orchestration, health, and admin operations |
| PostgreSQL | Concurrent chat, message, session, and presence records |
| Persistent runtime volume | Portfolio, briefs, local analytics, content overrides, connected sites, admin metadata, and audit files |
| S3/R2-compatible bucket | Attachment bytes and object lifecycle policy |
| Resend/SMTP | Transactional brief, chat, and follow-up email |

## Release Gates

**Application CI and production monitoring run in the private source repository.** The public repository runs [screenshot and gallery checks](SCREENSHOTS.md). Deploying VMNorth requires the separate private site build. Portfolio publishes its own pages through Cloudflare Pages.

Before a release can be promoted, the private pipeline checks:

1. Dependency and security audit
2. Production environment shape without printing secret values
3. ESLint and automated tests
4. Frontend and server TypeScript checks
5. Public and Admin PWA production builds
6. Bundle and image performance budgets
7. Responsive layout, locale, and interaction smoke checks
8. Built-server health and route smoke checks

## Release Sequence

1. Build immutable public and Admin PWA assets from the reviewed source revision.
2. Build the application container and apply the production environment at runtime.
3. Start or update the Node.js and PostgreSQL services on the private application network.
4. Keep persistent data stores mounted outside the replaceable application layer.
5. Validate `/api/chat/ready` and review the database and attachment-storage checks. The standalone S3/R2 preflight verifies that the bucket supports writing, reading, and deleting a probe object.
6. Smoke-test public routes, the admin sign-in surface, chat configuration, and required legal/support pages.
7. Continue scheduled production checks after deployment.

## Persistence and Backup Model

- PostgreSQL is backed up independently from the replaceable application container.
- JSON runtime documents and audit files live on persistent storage and are included in the host backup plan.
- Attachment metadata remains in PostgreSQL while file bytes live in the configured S3/R2-compatible bucket.
- Attachment retention is explicit and paired with a documented bucket lifecycle, versioning, or backup policy.
- Recovery tests must validate both metadata and file availability; restoring only one side is incomplete.

## Failure and Recovery Model

- Both health endpoints report dependency status. `/api/chat/ready` returns HTTP `503` when a required dependency fails, which the container health check and release smoke tests can detect.
- The previous application image remains the rollback target when a new image fails smoke checks.
- Runtime data is not rolled back with application code unless a documented data migration requires coordinated recovery.
- Email provider failure does not discard a saved brief or chat; delivery state remains visible for retry or fallback.
- Object-storage failure is reported separately from database health so operators can distinguish message availability from attachment availability.

## Security Notes

- Production secrets are injected at runtime and are never embedded in frontend bundles or this repository.
- Admin authentication, cookies, WebAuthn relying-party configuration, and same-origin checks terminate at the first-party application boundary.
- Cloudflare caching is not used for admin pages, APIs, session responses, or SSE streams.
- Health endpoints disclose safe status only; detailed credentials and access paths remain private.

## Intentionally Omitted

For security and privacy, this public overview does not include:

- Server IP addresses, SSH details, firewall rules, or operator accounts
- Production environment values or provider credentials
- Private GitHub Actions workflow files
- Backup bucket names, storage paths, or recovery credentials
- Customer data, conversations, analytics payloads, or logs

Technical reviewers can request a private walkthrough through [hello@vmnorth.com](mailto:hello@vmnorth.com) or [LinkedIn](https://www.linkedin.com/in/viacheslav-murakhin).
