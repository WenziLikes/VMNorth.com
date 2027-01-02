# VMNorth.com

**January 2, 2027 · [All apps](https://vmnorth.com/apps) · [Portfolio](https://viacheslavmurakhin.com/projects)**

| Product | Current status | Guide |
| --- | --- | --- |
| [VM Life](https://vmnorth.com/vm-life) | Private iPhone pilot. Local builds 40 and 41 add bill scanning, family tasks, widgets and a 30-day outlook. | [Project and screenshots](https://github.com/WenziLikes/VMLife) · [All 18 changes and testing limits](docs/VM-LIFE.md) |
| [VM One](https://vmnorth.com/vm-one) | Version 0.1.84 adds multilingual help before sign-in on iPhone and iPad. | [Project and screenshots](https://github.com/WenziLikes/VMOne) · [Booking, Settings and studio guide](docs/VM-ONE.md) |
| [FlipClock Display](https://vmnorth.com/flipclock) | Mac 1.2.0 and iPhone and iPad 1.1.0 are available. New widgets and extended sync are in testing. | [Release history](https://github.com/WenziLikes/FlipClock/blob/main/CHANGELOG.md) · [Build 34](https://github.com/WenziLikes/FlipClock/blob/main/PREVIEW.md) |

The studio presents all three products in English, French, Spanish and Russian. The portfolio adds engineering notes. [VM Life on desktop](screenshots/vm-life-product.png) · [Mobile](screenshots/mobile-vm-life.png) · [Widget gallery](screenshots/widget-gallery.png) · [On mobile](screenshots/widget-gallery-mobile.png)

[VM One on desktop](./screenshots/vm-one-product.png) · [Mobile](./screenshots/mobile-vm-one.png) · [FlipClock Display on desktop](./screenshots/flipclock-product.png) · [Mobile](./screenshots/mobile-flipclock.png)

**FlipClock for Mac · 1.4.0 Preview.** The [studio](https://vmnorth.com/flipclock) and [portfolio](https://viacheslavmurakhin.com/flipclock) share the same three screenshots. [Clock](https://github.com/WenziLikes/FlipClock/blob/main/screenshots/product-hero.png) · [Schedule](https://github.com/WenziLikes/FlipClock/blob/main/screenshots/schedule.png) · [Background · Pro](https://github.com/WenziLikes/FlipClock/blob/main/screenshots/background.png). The daily check compares the tabs with GitHub. If the portfolio blocks a runner, it uses the [deployment and browser test results](./docs/SCREENSHOTS.md#interactive-mac-gallery) for that commit.

**December 28 · FlipClock Pro preview.** [Support gallery](https://vmnorth.com/flipclock/support#pro-preview) · [Desktop](./screenshots/flipclock-pro-desktop.png) · [Phone](./screenshots/flipclock-pro-mobile.png). Five screenshots show annual plans on Mac, iPad and iPhone, lifetime access on iPhone and the landscape layout. Prices are examples. The development build introduces sustained wind audio at 15 km/h and stronger gusts from 25 km/h. The public Mac release remains 1.2.0.

**A multilingual full-stack product platform for sales, lead intake, real-time visitor communication, app releases, and secure business operations.**

[Live website](https://vmnorth.com) · [Pricing](https://vmnorth.com/pricing) · [Project brief](https://vmnorth.com/brief) · [Selected work](https://vmnorth.com/work/brand-websites) · [App catalog](https://vmnorth.com/apps) · [Portfolio](https://viacheslavmurakhin.com/projects) · [LinkedIn](https://www.linkedin.com/in/viacheslav-murakhin) · [Email](mailto:hello@vmnorth.com)

> This is a presentation-only portfolio repository. It documents the product and engineering decisions without publishing private source code, credentials, databases, logs, or production configuration.

![VMNorth.com homepage in the Studio theme](./screenshots/homepage.png)

Captured from the December 19, 2026 local production build with Studio, the default public theme.

## Case Study

### Problem

A digital studio website needed to do more than present services. It had to convert interest into structured leads, support multilingual client journeys, publish product work, provide real-time communication, and give the operator one secure place to manage the business.

### Constraints

- Keep public routes fast, responsive, localized, and indexable.
- Keep chat, cookies, passkeys, APIs, and live updates on predictable trust boundaries.
- Support operational data without exposing the database or admin runtime publicly.
- Allow the admin experience to work as an installable application on desktop and mobile.
- Keep the public portfolio useful to reviewers without exposing private implementation or production secrets.

### Key Decisions

- The React and TypeScript public site and Admin PWA share a Node.js server for APIs, authentication, email, and Server-Sent Events.
- PostgreSQL stores concurrent chat and session data; small, inspectable JSON stores hold editable content and selected operational metadata.
- The admin workspace is delivered as a separate installable PWA at `admin.vmnorth.com` while sharing the same protected backend.
- Connected sites use a lightweight embed with a stable `siteId`, allowing one admin panel to control chat across up to 32 websites.
- Project brief answers are validated and persisted server-side, then compiled into a PDF-ready document and email workflow.
- GA4 lead events are consent-gated, while selected first-party operational analytics remain available to the admin workspace.

### Outcome

The result is an operable product platform rather than a static portfolio: multilingual acquisition routes, structured project briefs, portfolio publishing, visitor chat, connected-site controls, analytics, health and release views, and passkey-first administration all work as one system.

### What I Learned

The most valuable architectural work was not adding isolated features; it was defining clear boundaries between public and admin surfaces, transactional and editable data, live and asynchronous communication, and public evidence versus private operational detail.

## Verified Results

On **December 19, 2026**, the local release check passed **166 tests across 27 test files**, both production builds, TypeScript checks, lint, environment template validation, and performance budgets. The built server passed public smoke checks. Eleven desktop and mobile public-page captures in the Studio theme showed zero page-level horizontal overflow. The Admin PWA shell, manifest, and service worker were verified on December 15.

The Lighthouse and responsive checks below ran on **August 30, 2026 (America/Toronto)**.

| Check | Verified result |
| --- | --- |
| Lighthouse 13.4.1 — mobile | Performance **77**, Accessibility **96**, Best Practices **100**, SEO **100** |
| Lighthouse 13.4.1 — desktop | Performance **97**, Accessibility **93**, Best Practices **96**, SEO **100** |
| Mobile lab signals | FCP **3.2 s**, LCP **4.7 s**, TBT **20 ms**, CLS **0** |
| Desktop lab signals | FCP **0.7 s**, LCP **1.1 s**, TBT **0 ms**, CLS **0** |
| Responsive smoke matrix | Seven public/admin entry routes passed at **390×1100**, **768×1100**, and **1280×900**; the homepage also had **0 px horizontal overflow at 390×844** |

Lighthouse values come from the August local production build and can vary with hardware and Lighthouse versions.

## Product Surfaces

- Public marketing routes for services, process, pricing, regional markets, contact, and small-business offers
- English, French, Spanish, and Russian route experiences
- Studio as the default visual theme, with a dedicated loading animation, responsive homepage, mobile navigation and localized page search
- Dynamic portfolio pages backed by editable project content
- Guided brief intake with server persistence, email delivery state, and PDF-ready output
- Visitor chat with restore, attachments, typing state, presence, SSE updates, and email follow-up
- Installable Admin PWA at `admin.vmnorth.com`
- Connected-sites registry with a per-site chat switch and source attribution
- Admin workspaces for inbox, briefs, local analytics, GA4 lead signals, observability, content, portfolio, health, release status, backups, audit history, and settings
- A multilingual [app catalog](https://vmnorth.com/apps) with VM One, the VM Life pilot and FlipClock Display for Mac, iPhone and iPad

## Admin Operations

The screenshots below use an isolated local runtime and synthetic `.test` contacts. They contain no production conversations, credentials, or customer data.

<table>
  <tr>
    <td width="50%">
      <strong>Operational overview</strong><br><br>
      <img src="./screenshots/admin-overview.png" alt="VMNorth admin operational overview with synthetic data">
    </td>
    <td width="50%">
      <strong>Connected-sites control</strong><br><br>
      <img src="./screenshots/admin-connected-sites.png" alt="VMNorth connected-sites admin workspace">
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Multi-site inbox</strong><br><br>
      <img src="./screenshots/admin-inbox.png" alt="VMNorth admin inbox with synthetic conversations">
    </td>
    <td width="50%">
      <strong>System health</strong><br><br>
      <img src="./screenshots/admin-system-health.png" alt="VMNorth system health workspace in an isolated runtime">
    </td>
  </tr>
</table>

The workspace is entered through passkey-first authentication, with TOTP and one-time recovery codes available as controlled fallback methods.

<p align="center">
  <img src="./screenshots/admin-login.png" alt="VMNorth passkey-first admin sign-in" width="720">
</p>

## Selected Public Screens

Pricing and the brief were captured at `1280 × 900` and selected work at `1440 × 960` from the December 19, 2026 local production build. The FlipClock Display preview was captured on January 2, 2027 UTC at `1440 × 960`.

<table>
  <tr>
    <td width="50%">
      <strong>Commercial pricing surface</strong><br><br>
      <img src="./screenshots/pricing.png" alt="VMNorth pricing page">
    </td>
    <td width="50%">
      <strong>Guided project brief</strong><br><br>
      <img src="./screenshots/project-brief.png" alt="VMNorth guided project brief">
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Dynamic project presentation</strong><br><br>
      <img src="./screenshots/brand-websites.png" alt="VMNorth project case page">
    </td>
    <td width="50%">
      <strong>FlipClock Display</strong><br><br>
      <img src="./screenshots/flipclock-product.png" alt="FlipClock Display product page with development examples">
    </td>
  </tr>
</table>

## Mobile Experience

The homepage, pricing, brief and selected work were captured on December 19, 2026. The FlipClock Display preview was captured on January 2, 2027 UTC. These public mobile screens use a `390 × 844` CSS viewport. The Admin access screenshot is from an earlier isolated runtime.

<table>
  <tr>
    <td width="33%">
      <strong>Homepage</strong><br><br>
      <img src="./screenshots/mobile-home.png" alt="VMNorth mobile homepage">
    </td>
    <td width="33%">
      <strong>Pricing</strong><br><br>
      <img src="./screenshots/mobile-pricing.png" alt="VMNorth mobile pricing page">
    </td>
    <td width="33%">
      <strong>Project brief</strong><br><br>
      <img src="./screenshots/mobile-brief.png" alt="VMNorth mobile project brief">
    </td>
  </tr>
  <tr>
    <td width="33%">
      <strong>Selected work</strong><br><br>
      <img src="./screenshots/mobile-work.png" alt="VMNorth mobile project page">
    </td>
    <td width="33%">
      <strong>FlipClock Display</strong><br><br>
      <img src="./screenshots/mobile-flipclock.png" alt="FlipClock Display mobile product page">
    </td>
    <td width="33%">
      <strong>Admin access</strong><br><br>
      <img src="./screenshots/mobile-admin.png" alt="VMNorth mobile admin sign-in">
    </td>
  </tr>
</table>

## Catalog and mobile help

### FlipClock Display · Mobile layouts and terms

The [device gallery](https://vmnorth.com/flipclock#mobile-preview) and [forecast](https://vmnorth.com/flipclock#weather-preview) use the dark product theme. Help, privacy and terms use the light Studio theme. [GitHub Actions](https://github.com/WenziLikes/VMNorth.com/actions/workflows/flipclock-screenshots.yml) checks 18 FlipClock captures and two catalog views against the public site daily. [How to refresh the screenshots](./docs/SCREENSHOTS.md)

| January 2, 2027 UTC web captures | Desktop | Phone |
| --- | --- | --- |
| iPhone and iPad simulator examples | [View](./screenshots/flipclock-devices.png) | [View](./screenshots/flipclock-devices-mobile.png) |
| Clearing weather and background data | [View](./screenshots/flipclock-privacy-choices.png) | [View](./screenshots/flipclock-privacy-choices-mobile.png) |
| Mac terms, English edition of November 22 | [View](./screenshots/flipclock-terms.png) | [View](./screenshots/flipclock-terms-mobile.png) |

The support header separates FlipClock 1.2.0 from its macOS 13 minimum requirement. [Desktop](./screenshots/flipclock-support.png) · [Phone](./screenshots/flipclock-support-version-mobile.png). The [Mac 1.4 preview](https://github.com/WenziLikes/FlipClock/blob/main/screenshots/icloud-140.jpg) shows simulated sync. The [updated setting](https://github.com/WenziLikes/FlipClock/blob/main/screenshots/icloud-setting.png) names Mac, iPhone and iPad. Mac build 21 still says “iCloud · Mac + iPhone”.

The [iCloud setup guide](./screenshots/flipclock-support-sync.png) explains how to enable sync and links to a simulated connection. [Mobile help](https://vmnorth.com/flipclock/support#iphone) and [privacy controls](https://vmnorth.com/apps/flipclock-display/privacy-choices#mobile-data) cover the preview. The store download is for Mac 1.2.0.


[Personal portfolio and policy links](./screenshots/apps-catalog-portfolio.png) · [iPhone and iPad support](./screenshots/flipclock-support-mobile.png) · [Mobile privacy controls](./screenshots/flipclock-privacy-mobile.png)

The catalog links to Viacheslav Murakhin’s personal portfolio. The help pages cover the iPhone and iPad release. These 390 × 844 captures show the mobile website. The [iPhone and iPad app screenshots](https://github.com/WenziLikes/FlipClock#iphone-and-ipad) are separate.

### FlipClock Display · Mac 1.4.0 preview

The Mac 1.4.0 preview uses demonstration weather. The original iCloud control shared 11 preferences. [Later test builds](https://vmnorth.com/flipclock#widgets) extend sync to saved looks, glass, schedules and sound settings. The 17 themes use coordinated colours for the time, date and forecast.

![Weather over Banff with the rain scene selected](./screenshots/flipclock-prototype.png)

### Mobile product galleries

- [FlipClock 1.1.0 (15)](https://vmnorth.com/flipclock#pro-themes) shows theme access on iPhone and iPad before and after activating Pro. [Desktop](screenshots/flipclock-themes-desktop.png) · [Phone](screenshots/flipclock-themes-mobile.png) · [Mac 1.4.0 video](https://vmnorth.com/flipclock-media/flipclock-preview-140.mp4)
- [VM One 0.1.83 (153)](https://vmnorth.com/vm-one#studio-alerts) shows sign-in and a simulated booking notification leading to a sample consultation. [Desktop](screenshots/vm-one-alerts-desktop.png) · [Phone](screenshots/vm-one-alerts-mobile.png)

## App and Trust Surfaces

The [app catalog](https://vmnorth.com/apps) connects each app to its own product, support and privacy pages. VM One has separate links for the product overview, iPhone and iPad download, and studio sign-in. The FlipClock Display page separates the [Mac App Store release](https://vmnorth.com/flipclock) from a [Pro forecast preview](https://vmnorth.com/flipclock#weather-preview). The preview uses demo forecasts and a CC0 photograph by Cam Adams.

The app catalog was captured on January 2, 2027 UTC. It links to Viacheslav Murakhin’s personal projects and their own privacy and copyright pages. The same session covered support and privacy, including [iCloud setup](./screenshots/flipclock-support-sync.png) and [what sync shares](./screenshots/flipclock-privacy-sync.png). November 22 is the effective date of the Mac terms.

| App | What people can do | Download and help |
| --- | --- | --- |
| [VM One](https://vmnorth.com/vm-one) · iPhone and iPad | Clients find services and book appointments. Teams can [sign in](https://booking.vmnorth.com/login) with a passkey or email code on supported devices. Version 0.1.84 adds help and policy links before sign-in. | [App Store](https://apps.apple.com/ca/app/vm-one/id6840408615) · [Support](https://vmnorth.com/vm-one/support) · [Privacy](https://vmnorth.com/vm-one/privacy) |
| [VM Life](https://vmnorth.com/vm-life) · private pilot | Review bills, tasks, reminders and access. [Build notes](docs/VM-LIFE.md) | [Support](https://vmnorth.com/vm-life/support) · [Privacy](https://vmnorth.com/vm-life/privacy) · [Terms](https://vmnorth.com/vm-life/terms) |
| FlipClock Display · iPhone and iPad | Version 1.1.0 supports touch gestures, desk mode, StandBy and resizable iPad layouts. | [App Store](https://apps.apple.com/ca/app/flipclock-display/id6759590290?platform=iphone) · [Mobile support](https://vmnorth.com/flipclock/support#iphone) |
| [FlipClock Display](https://vmnorth.com/flipclock) · macOS | Version 1.2.0 adds scheduled launch, smart exclusions, OLED protection and local backgrounds with Pro. | [Mac App Store](https://apps.apple.com/ca/app/flipclock-display/id6759590290?mt=12) · [Support](https://vmnorth.com/flipclock/support) · [Privacy](https://vmnorth.com/flipclock/privacy) · [Terms](https://vmnorth.com/flipclock/terms) |

<table>
  <tr>
    <td width="50%">
      <strong>App catalog</strong><br><br>
      <img src="./screenshots/apps-catalog.png" alt="VMNorth app catalog with FlipClock Display and VM One">
    </td>
    <td width="50%">
      <strong>FlipClock Display · Terms of Use</strong><br><br>
      <img src="./screenshots/flipclock-terms.png" alt="FlipClock Display terms page">
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>FlipClock Display · Support documentation</strong><br><br>
      <img src="./screenshots/flipclock-support.png" alt="FlipClock Display support page">
    </td>
    <td width="50%">
      <strong>FlipClock Display · Privacy documentation</strong><br><br>
      <img src="./screenshots/flipclock-privacy.png" alt="FlipClock Display privacy page">
    </td>
  </tr>
</table>

## Core Stack

| Frontend | Backend | Data and realtime | Delivery |
| --- | --- | --- | --- |
| React 19, TypeScript, React Router, Vite | Custom Node.js HTTP server | PostgreSQL, inspected JSON stores, Server-Sent Events | Docker Compose, Caddy, Cloudflare, private GitHub Actions CI |

Additional implementation areas include CSS Modules, Three.js, WebAuthn passkeys, TOTP, recovery codes, secure cookies, audit logging, S3/R2-compatible attachment storage, Resend/SMTP delivery, GA4 consent handling, and PDF brief generation.

## System Shape

```mermaid
flowchart LR
    Visitor["Public visitors"] --> Web["React public app"]
    External["Connected websites"] --> Embed["Site-aware chat embed"]
    Embed --> Server
    Admin["Admin PWA"] --> Server["Shared Node.js server"]
    Web --> Server
    Server --> Database[("PostgreSQL")]
    Server --> Content["Editable JSON stores"]
    Server --> Objects["S3/R2 attachments"]
    Server --> Email["Resend / SMTP"]
    Web --> GA4["Consent-gated GA4"]
```

Read [Architecture Overview](./docs/ARCHITECTURE_OVERVIEW.md) for data flows, security boundaries, and trade-offs. Read [Deployment Overview](./docs/DEPLOYMENT_OVERVIEW.md) for the sanitized production topology. Use [Demo Script](./docs/DEMO_SCRIPT.md) for a short interview walkthrough. Reviewer briefs are available for [Canadian hiring teams](./docs/HR_SUMMARY_CA.md) and [Russian-speaking reviewers](./docs/HR_SUMMARY_RU.md).

## CI and Source Access

**Application CI and production monitoring run in the private source repository.** The private pipeline covers security audit, environment validation, linting, tests, frontend and server type checks, production builds, performance budgets, layout/locale checks, built-server smoke checks, and scheduled production monitoring.

This public repository runs [gallery checks](docs/SCREENSHOTS.md) on read-only public pages. The [January 2 run](https://github.com/WenziLikes/VMNorth.com/actions/runs/53342413463) verified the captured pages and the interactive Mac gallery on both sites. A private source walkthrough can be arranged for a serious hiring or technical-review conversation without sharing production credentials, customer data, or operational secrets.

## Contact

For a technical walkthrough, private code review, or product discussion:

- [LinkedIn — Viacheslav Murakhin](https://www.linkedin.com/in/viacheslav-murakhin)
- [Email — hello@vmnorth.com](mailto:hello@vmnorth.com)
- [Portfolio — viacheslavmurakhin.com](https://viacheslavmurakhin.com)

Portfolio materials are provided under the repository's [custom presentation license](./LICENSE).
