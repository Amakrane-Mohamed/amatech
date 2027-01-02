import { Dates, Updates } from "../legal";
import { path } from "../feature";

export const metadata = {
  title: "Privacy Policy",
  description: "How 2027 Yearly Planner handles local journals, calendar events, reminders, widgets, subscriptions and optional analytics.",
  alternates: { canonical: path + "/privacy-policy" },
};

export default function Privacy() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <Dates />
      <p>This policy explains how 2027 Yearly Planner: Goals handles your information on iPhone and iPad. You can plan offline without creating a planner account.</p>
      <h2>1. Planner content and local storage</h2>
      <p>The app uses local device storage (SharedPreferences) to save entries, tasks, appointments, journal pages, goals, milestones, habits and personalization settings. It uses these records to display your plans, calculate progress and remember your choices. The app has no built-in cloud sync. Your device backups may include this information.</p>
      <h2>2. Calendar, reminders and widgets</h2>
      <p>If you connect Apple Calendar, iOS may ask for full calendar access. The app reads event titles, identifiers, dates, times, all-day status and calendar colors to show events alongside your plans. You can revoke access in iOS Settings. Calendar accounts may sync independently.</p>
      <p>With permission, the app schedules local notifications. Reminder text can appear on your Lock Screen. Change notification permissions or hide previews in Settings.</p>
      <p>To prepare Home Screen widgets, the app shares notes, nearby planner entries, yearly progress, cover information and access status with its WidgetKit extension through shared App Group storage on your device. People who can see your screen may see widget content. Removing a widget hides it but may leave the shared data in storage.</p>
      <h2>3. Payments and subscription records</h2>
      <p><a href="https://www.apple.com/legal/privacy/en-ww/">Apple</a> processes App Store payments. <a href="https://www.revenuecat.com/privacy/">RevenueCat</a> processes an app user ID, transaction identifiers, purchase history, subscription status and technical device information to verify and restore premium access.</p>
      <h2>4. Anonymous authentication</h2>
      <p>Firebase Anonymous Authentication assigns a user ID so the app can recognize an authenticated session without asking for a name or email. Google may process that ID, authentication tokens, IP address and device information to authenticate requests and prevent abuse. This ID can link activity across sessions.</p>
      <h2>5. Optional analytics</h2>
      <p>With your consent, Firebase Analytics measures how people use features so we can identify improvements. Events can include opening a screen, creating a journal or completing a habit. These events describe actions separately from the text you enter. Google may process an app instance ID, device model, operating system, app version and approximate country or region inferred from network information.</p>
      <p>You can decline analytics or withdraw consent through the app’s analytics preference. Withdrawal applies to future collection and does not erase earlier records or disable authentication or purchase verification. For deletion requests, contact us below. Apple’s diagnostic sharing has separate system settings.</p>
      <p>See <a href="https://firebase.google.com/support/privacy">Firebase data processing details</a> and the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.</p>
      <h2>6. Retention, deletion and security</h2>
      <p>Local records persist until removed or overwritten. Delete individual entries where available. Deleting the app may remove local data, depending on iOS behavior and backups. Offloading can keep data. Manage backups, Apple Calendar records and subscriptions separately. We cannot recover local entries from a planner server.</p>
      <p>If you email us, we use your address and message to respond and retain them as needed to resolve your request or meet legal obligations. Providers may retain authentication, transaction, analytics and diagnostic records under their own policies and legal obligations. Deleting the app does not erase those records. Email us to request deletion of records we control. We may need an app identifier to locate them. Please do not send passwords or journal entries.</p>
      <p>We rely on iOS app storage protections. Use a device passcode and protect your backups. No storage or transmission method is completely secure.</p>
      <h2>7. Your rights and international processing</h2>
      <p>Where the GDPR applies, processing may be necessary to provide requested services, verify purchases, meet legal duties or pursue legitimate interests in security and troubleshooting. Optional analytics relies on consent. Providers may process data abroad. Where required, transfers need safeguards such as an adequacy decision or standard contractual clauses.</p>
      <p>Depending on your location, you may request access, correction, deletion or portability, object to or restrict processing, withdraw consent or complain to a data protection authority. Where the California Consumer Privacy Act (CCPA) applies, residents may request disclosure of categories, sources, purposes, recipients and specific data, request correction or deletion, opt out of sale or sharing, limit certain sensitive data uses and exercise rights without discrimination. Contact us below. We may need to verify your identity and cannot access records held only on your device.</p>
      <h2>8. Children</h2>
      <p>Children should use the app only with any consent required by local law. Parents or guardians who believe a child has provided personal information without required permission can contact us to request review and deletion. Please avoid sending private journal content.</p>
      <Updates section={9} />
    </>
  );
}
