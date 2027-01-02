# VM Life for iPhone and the web

[GitHub project](https://github.com/WenziLikes/VMLife) · [17 screenshots](https://github.com/WenziLikes/VMLife/blob/main/GALLERY.md) · [User guide](https://github.com/WenziLikes/VMLife/blob/main/GUIDE.md) · [Build notes](https://github.com/WenziLikes/VMLife/blob/main/PREVIEW.md)

[Private preview](https://vmnorth.com/vm-life) · [Engineering notes](https://viacheslavmurakhin.com/vm-life) · [Support](https://vmnorth.com/vm-life/support) · [Privacy](https://vmnorth.com/vm-life/privacy) · [Terms](https://vmnorth.com/vm-life/terms)

**January 2, 2027 · Private pilot · iOS 17 or later.** The five English app screens use sample records from build 38. Build 39 is the last documented TestFlight candidate. The changes below are in local builds 40 and 41 of version 1.0. They require a matching server and have not been distributed to pilot users.

[Desktop overview](../screenshots/vm-life-product.png) · [Mobile overview](../screenshots/mobile-vm-life.png) · [Latest features on desktop](../screenshots/life-builds.png) · [On mobile](../screenshots/life-builds-mobile.png)

![VM Life planner with sample records, calendar and private preview label](../screenshots/vm-life-product.png)

## Start with a bill

Skip connections during setup to use manual entries. Add a task or bill, check its source and due date, then open Calendar. Where enabled, the pilot can suggest records from email, forwarded messages and test transactions. Review extracted details before accepting a suggestion. Use Trust Centre to check access, export records or remove the workspace. Bank connections are limited to testing. Paid subscriptions are not active in the pilot.

## Build 40 · Editing and reminders

| Change | How it works |
| --- | --- |
| Edit a record | Change the title and date of a manual task, or the amount and currency of an open manual bill. Imported entries retain their source. |
| Monthly bills | Enable **Repeat monthly**. The next bill appears on the due date even when the previous bill is open. A bill due on the 31st uses the last day of shorter months and returns to the 31st when possible. |
| Reminder time | Choose the day and local delivery time separately in **Calendar → Reminders**. |
| Time zones | Ordinary deadlines follow the iPhone’s time zone after reopening the app. A meeting with a fixed start keeps its original instant. |
| Snooze | Postpone on this phone for an hour, until 6 pm if still available, or until tomorrow at the saved time. |
| Undo | Reverse a completion or payment mark within nine seconds. Recording a payment does not move funds. |
| Search | Find bills, tasks, documents and deliveries by name or tracking number. |
| Queue status | **Next reminder** reflects the iOS queue. The phone schedules up to 48 upcoming reminders, prioritising snoozed items. |
| Open from an alert | A local alert can open its record after unlock. A summary of multiple server changes opens the app. |
| Test delivery | **Send test notification** requests a local alert after about five seconds. This checks the local path only. |

## Build 41 · Capture, sharing and review

1. **Widgets.** Small and medium Home Screen layouts and three Lock Screen formats show counts. Tap to open Calendar or use the medium widget’s plus button to start a task. Face ID hides counts after refresh. Sign-out clears the summary.
2. **Siri and Shortcuts.** Start a bill or task with an optional date and amount. Review the draft before saving. Cancel discards it.
3. **Scan a bill.** Choose **Add → Bill → Scan bill** for up to four pages, or select a photo. Vision reads the image on the device. Verify the supplier, amount, currency and date. Enter ambiguous dates manually.
4. **Family Autopilot.** Share and assign a task, review workloads, reassign, complete or reopen it. Both members see the updated state after refresh. Access depends on the family plan and permissions.
5. **Weekly report.** Compare the last seven days with the previous Monday–Sunday period. Totals reflect completions, reversals and payments, with currencies separated. Share only the period and totals, or enable a Monday reminder.
6. **Next 30 days.** The outlook includes today and projects recurring bills. It separates overdue amounts and currencies and excludes income. It cannot initiate payments.
7. **History and Trash.** Inspect up to 500 changes. Eligible open manual bills, tasks and documents stay in Trash until restored or permanently deleted. Restoring a record leaves previous sharing disabled.
8. **Grouped reminders.** Deadlines at the same time share one notification without titles or amounts. Open it to inspect the records and snooze one independently.

## Verification and limits

The SwiftUI app uses a Spring Boot API with PostgreSQL. The widget reads a separate count summary without session credentials. The build 41 test record reports 270 server tests, 17 iOS tests across multiple runs and nine simulator UI scenarios. Examples include two-account permissions, Vision on a test image, widget links and local StoreKit tests.

Physical iPhone checks still include widget data sharing, camera capture, Siri and notification delivery. The App Group association and remote push delivery require separate verification. Build 41 has not been deployed to the pilot server, TestFlight or App Review.
