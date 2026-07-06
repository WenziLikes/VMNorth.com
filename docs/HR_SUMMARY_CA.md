# Canadian HR Summary

VMNorth.com is a production-oriented full-stack portfolio project for Canadian recruiters, hiring managers, and technical screeners. It is not just a landing page. It is a working product platform with a multilingual public website, lead intake, visitor chat, secure admin operations, backend persistence, deployment documentation, and release checks.

## Why This Matters For Canadian Hiring

- The public product supports English and French, which is directly relevant for Canadian digital products and client-facing work.
- The project includes a Canada market route and North American pricing context.
- The work demonstrates end-to-end ownership across product, UI, backend, security, deployment, and documentation.
- The repository is structured so both technical and non-technical reviewers can understand the scope quickly.
- The project shows practical production thinking, not only local demo work.

## What The Project Demonstrates

- Frontend implementation with React, TypeScript, React Router, Vite, CSS Modules, responsive layouts, and localized route shells.
- Backend ownership through a custom Node.js HTTP server instead of a static-only site or third-party chat widget.
- Realtime visitor/admin communication through Server-Sent Events.
- PostgreSQL persistence for chat sessions, messages, admin tokens, and presence state.
- JSON runtime storage for portfolio content, saved briefs, analytics, CMS overrides, admin profile, auth metadata, and audit logs.
- Secure admin access with WebAuthn/passkeys, TOTP fallback, recovery codes, secure cookies, rate limits, and optional IP allowlisting.
- Operational admin surfaces for inbox, saved briefs, analytics, content control, release status, health, retention, and portfolio publishing.
- Deployment readiness with Docker Compose, Caddy, Cloudflare, GitHub Actions, smoke checks, and documented runbooks.

## Full-Stack Implementation

```text
React + TypeScript + Vite frontend
        |
        v
Custom Node.js same-origin server
        |
        +-- API and admin routes
        +-- Server-Sent Events
        +-- Passkey/TOTP/recovery auth
        +-- Email notifications
        +-- Health and readiness checks
        |
        +-- PostgreSQL operational data
        +-- JSON runtime stores
        +-- R2/S3 attachment storage
        +-- Resend email delivery with SMTP fallback
```

The same Node.js runtime serves the compiled frontend and backend routes. That keeps the public website, admin workspace, chat API, cookies, WebAuthn, and realtime streams on one origin.

## How It Is Deployed

The production deployment model is prepared for a VPS:

```text
vmnorth.com
  -> Cloudflare DNS/proxy/WAF
  -> Caddy HTTPS reverse proxy
  -> Node.js application container
  -> PostgreSQL container + persistent runtime storage
  -> Cloudflare R2/S3 attachments + Resend email delivery
```

Docker Compose runs Caddy, Node.js, and PostgreSQL. Node.js and PostgreSQL are private on the Docker network and are not exposed directly to the public internet.

GitHub Actions covers security audit, environment validation, linting, tests, TypeScript checks, production build, performance budgets, smoke checks, and scheduled production monitoring.

## Strong Interview Framing

Short version:

> Built a multilingual full-stack product platform with React, TypeScript, Node.js, PostgreSQL, realtime visitor chat, secure passkey-first admin operations, content publishing, analytics, Docker/VPS deployment, Cloudflare/Caddy routing, and CI-backed production checks.

Canadian hiring version:

> I built a production-oriented digital platform with English/French-ready public routes, real customer-intake flows, a custom backend, secure admin tooling, database persistence, deployment automation, and documentation suitable for handoff to an engineering team.

## What To Review First

1. Open the live website: `https://vmnorth.com`
2. Review pricing, brief intake, selected work, and app release pages.
3. Check the admin sign-in screenshot to understand the security model.
4. Read `docs/ARCHITECTURE_OVERVIEW.md` for the technical shape.
5. Read `docs/DEMO_SCRIPT.md` for a fast interview walkthrough.

## Source Code Note

This public repository is intentionally presentation-only. The private source code, production configuration, credentials, databases, logs, and operational materials are not included. The public package is prepared for portfolio and hiring review.
