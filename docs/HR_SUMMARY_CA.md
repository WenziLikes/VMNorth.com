# Canadian Hiring Summary

[VM One 0.1.83](https://vmnorth.com/vm-one) now opens the correct visit from older notifications. The app supports passkeys and email codes on supported iPhones and iPads. Specialists can open an assigned visit directly from a booking alert.

This is a one-page reviewer brief for Canadian recruiters and hiring managers. The canonical product details, evidence, and screenshots live in the repository [README](../README.md).

## Fast Summary

VMNorth.com is a production-oriented full-stack portfolio project, not a landing-page mockup. It combines a multilingual public product, structured lead intake, real-time visitor communication, an installable admin workspace, persistent backend data, and documented delivery controls.

The work demonstrates end-to-end ownership across product structure, UX, frontend, backend, authentication, data boundaries, localization, deployment design, verification, and technical communication.

## Why It Is Relevant in Canada

- English and French product routes support bilingual client-facing work.
- The system includes a Canada-specific market route and North American commercial context.
- The project shows practical ownership across design, engineering, security, operations, and documentation.
- The public package is structured for both non-technical screening and deeper technical discussion.

## Evidence to Review

| Review goal | Start here |
| --- | --- |
| Product scope and measured results | [README and verification snapshot](../README.md#verified-results) |
| Published apps for iPhone, iPad and Mac | [VM One and FlipClock Display](../README.md#app-and-trust-surfaces) |
| Mac 1.4.0 preview | [Free iCloud sync](../screenshots/flipclock-support-sync.png) for 11 preferences and an [expanded Pro forecast](../screenshots/flipclock-prototype.png) with demo data |
| Admin PWA and connected-site operations | [Admin screenshots](../README.md#admin-operations) |
| Data flows, security, and trade-offs | [Architecture Overview](./ARCHITECTURE_OVERVIEW.md) |
| Production topology and release gates | [Deployment Overview](./DEPLOYMENT_OVERVIEW.md) |
| Short interview walkthrough | [Demo Script](./DEMO_SCRIPT.md) |
| Live product | [vmnorth.com](https://vmnorth.com) |

VM One separates the [iPhone and iPad download](https://apps.apple.com/ca/app/vm-one/id6840408615) from [studio sign-in](https://booking.vmnorth.com/login) by email code or passkey.

## Interview Framing

> Built a multilingual full-stack product platform with React, TypeScript, Node.js, PostgreSQL, real-time visitor chat, structured lead intake, an installable passkey-first Admin PWA, connected-site controls, analytics, and CI-backed production checks.

Useful follow-up topics:

- Why SSE was selected for live updates
- Why transactional chat data and editable operational documents use different storage models
- How the public site and Admin PWA share the API while calling it from their own hosts
- How public portfolio evidence is separated from private source and production configuration

## Source Review

The source code and private workflow definitions are intentionally not public. A private technical walkthrough can be arranged for a serious hiring conversation without sharing credentials, customer data, or production access.

[LinkedIn](https://www.linkedin.com/in/viacheslav-murakhin) · [Email](mailto:hello@vmnorth.com) · [Portfolio](https://viacheslavmurakhin.com)
