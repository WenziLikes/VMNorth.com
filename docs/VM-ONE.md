# VM One for clients and studios

[GitHub project](https://github.com/WenziLikes/VMOne) · [34 screenshots](https://github.com/WenziLikes/VMOne/blob/main/GALLERY.md) · [Client guide](https://github.com/WenziLikes/VMOne/blob/main/BOOKING.md) · [Studio guide](https://github.com/WenziLikes/VMOne/blob/main/STUDIO.md)

[App Store](https://apps.apple.com/ca/app/vm-one/id6840408615) · [Product](https://vmnorth.com/vm-one) · [Studio sign-in](https://booking.vmnorth.com/login) · [Support](https://vmnorth.com/vm-one/support) · [Privacy](https://vmnorth.com/vm-one/privacy) · [Terms](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/)

**0.1.84 (154) · December 30, 2026 UTC · iOS and iPadOS 16.4+**

[Desktop](../screenshots/vm-one-product.png) · [Phone](../screenshots/mobile-vm-one.png) · [Release notes on mobile](../screenshots/one-release-mobile.png) · [Engineering case study](https://viacheslavmurakhin.com/vm-one)

![VM One 0.1.84 Settings update](../screenshots/one-release.png)

## Find help before signing in

Open **Settings → About VM One** to read the guide. The app chooses the product page using the interface language. Support and privacy open the studio’s public pages. Terms of Use opens the Apple standard agreement. These links also work after sign-in.

| Interface | Product guide |
| --- | --- |
| English or Ukrainian | [English](https://vmnorth.com/vm-one) |
| Français | [Français](https://vmnorth.com/fr/vm-one) |
| Español | [Español](https://vmnorth.com/es/vm-one) |
| Русский | [Русский](https://vmnorth.com/ru/vm-one) |

## Book and manage a visit

1. Open the studio link, scan a QR code or find a business in the directory. Choose a service, optional extras, a specialist and an available time in the studio’s time zone.
2. Check whether the studio confirms instantly or reviews a request. A studio may offer a waitlist or require an eligible deposit. Use the private confirmation link to view, reschedule or cancel under the studio’s rules.
3. On a new device use [Recover appointment links](https://booking.vmnorth.com/recover-bookings) with the booking email. Keep private links and verification codes out of support messages.

## Run a studio

Set up services, staff availability and blocked time. Publish the booking page, share its QR code and review requests in the shared calendar. The web workspace and mobile app share appointments and client records. A database transaction rechecks availability before saving to prevent double booking.

Specialists can enable assigned booking alerts in **My schedule**. Tapping an alert opens the visit date in the studio’s time zone and highlights the appointment. Owners and managers can open the visit details. If alerts are missing, check both device permissions and the app’s notification settings.

Depending on the plan and configuration, studios can offer recurring visits, service packages, loyalty rewards and deposits. Smart Fill matches freed slots to waiting clients. Reports and Business Assistant help teams review completed work and follow-ups.

## Release history and evidence

| Version | Change |
| --- | --- |
| 0.1.84 (154) | A four-language app guide and public support, privacy and terms links in Settings |
| 0.1.83 (153) | Older booking notifications now lead to the intended appointment |
| 0.1.82 (152) | Passkeys on supported devices, email code fallback and assigned booking alerts |

[Sign-in and appointment on desktop](../screenshots/vm-one-alerts-desktop.png) · [Mobile](../screenshots/vm-one-alerts-mobile.png)

The appointment example uses a simulator, a fictional visit and a simulated notification from build 153. It demonstrates navigation. Physical push delivery is a separate test. Link routing tests for 154 cover all five interface languages and ensure that staging and local support URLs stay isolated from production.
