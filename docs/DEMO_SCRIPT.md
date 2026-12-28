# Demo Script

Use this as a short walkthrough for recruiters, hiring managers, or technical interviewers. The goal is to show product judgment and engineering boundaries, not to enumerate every feature.

## Two-Minute Version

VMNorth.com turns a multilingual studio website into an operating product: visitors can evaluate services, submit a structured brief, browse work, or start a conversation; the operator can manage leads, connected websites, content, health, and releases from an installable passkey-first Admin PWA.

The public package includes measured verification results, real product screens, an architecture explanation, and a sanitized deployment model. Private source and production configuration remain separate.

## Suggested Walkthrough

1. Start with the [README overview](../README.md) and explain the problem, constraints, and key decisions.
2. Show the December release check with 166 passing tests and both production builds, along with the dated Lighthouse and responsive results. [Verified Results](../README.md#verified-results)
3. Show the default Studio homepage and mobile navigation, then open pricing and the project brief to demonstrate the conversion flow and multilingual routes. [Homepage](https://vmnorth.com) · [Pricing](https://vmnorth.com/pricing) · [Project brief](https://vmnorth.com/brief)
4. Show the [Admin Operations](../README.md#admin-operations) screenshots: overview, multi-site inbox, connected-site controls, and system health. The screenshots use synthetic data.
5. Explain that `admin.vmnorth.com` is an installable PWA sharing the protected backend, database, and authentication boundary with the public product.
6. Use [Architecture Overview](./ARCHITECTURE_OVERVIEW.md) to discuss SSE, PostgreSQL and JSON storage, and how the two frontend hosts share the API.
7. Finish with [Deployment Overview](./DEPLOYMENT_OVERVIEW.md) and state clearly that CI and production monitoring run in the private source repository.

Open the [app catalog](https://vmnorth.com/apps) and compare the two product paths. Show [VM One for iPhone and iPad](https://vmnorth.com/vm-one), then compare the [App Store download](https://apps.apple.com/ca/app/vm-one/id6840408615) and [studio sign-in](https://booking.vmnorth.com/login). Show email and passkey sign-in on the web and on supported devices. Version 0.1.83 fixes navigation from older booking alerts. Explain how an alert opens the assigned visit in My schedule. Then open [FlipClock Display](https://vmnorth.com/flipclock) to compare the clock, schedule and custom background in 1.2.0. In the Mac 1.4.0 preview, switch between rain, sunset and snow with demo data. Open Support to show the free iCloud setup, then Privacy to review the 11 shared settings. The expanded forecast requires Pro. The Mac App Store link opens the released clock. Switch the catalog language and check that each app still leads to its own support and privacy pages.

## Strong Interview Framing

> Built a multilingual full-stack product platform with structured lead intake, real-time visitor chat, an installable passkey-first Admin PWA, connected-site controls, persistent backend data, consent-gated analytics, and CI-backed production verification.

Useful follow-up points:

- I treated the system as an operated product, not a static portfolio.
- I used SSE because updates are primarily server-to-client while writes remain explicit HTTP requests.
- I separated transactional data from bounded editable documents instead of forcing every workload into one store.
- I kept public evidence useful without exposing private source, production credentials, or customer data.

For a private technical walkthrough: [LinkedIn](https://www.linkedin.com/in/viacheslav-murakhin) · [hello@vmnorth.com](mailto:hello@vmnorth.com)
