import { path } from "../feature";

export const metadata = {
  title: "Privacy Policy",
  description: "How 2027 Yearly Planner handles local journals, calendar events, reminders, widgets, subscriptions and optional analytics.",
  alternates: { canonical: path + "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>Effective and last updated December 29, 2026</p>
      <p>This policy explains how 2027 Yearly Planner: Goals handles your information on iPhone and iPad. You can plan offline without creating a planner account.</p>
      <h2>What stays in your planner</h2>
      <p>The app uses local device storage (SharedPreferences) to save entries, tasks, appointments, journal pages, goals, milestones, habits and personalization settings. It uses these records to display your plans, calculate progress and remember your choices. The app has no built-in cloud sync. Your device backups may include this information.</p>
      <h2>Calendar, reminders and widgets</h2>
      <p>If you connect Apple Calendar, iOS may ask for full calendar access. The app reads event titles, identifiers, dates, times, all-day status and calendar colors to show events alongside your plans. You can revoke access in iOS Settings. Calendar accounts may sync independently.</p>
      <p>With permission, the app schedules local notifications. Reminder text can appear on your Lock Screen. Change notification permissions or hide previews in Settings.</p>
      <p>To prepare Home Screen widgets, the app shares notes, nearby planner entries, yearly progress, cover information and access status with its WidgetKit extension through shared App Group storage on your device. People who can see your screen may see widget content. Removing a widget hides it but may leave the shared data in storage.</p>
      <h2>Purchases and app activity</h2>
      <p><a href="https://www.apple.com/legal/privacy/en-ww/">Apple</a> processes App Store payments. When configured, <a href="https://www.revenuecat.com/docs/platform-resources/apple-platform-resources/apple-app-privacy">RevenueCat</a> processes an app user ID, purchase records, subscription status and technical device information to verify and restore premium access.</p>
      <p>When enabled, <a href="https://firebase.google.com/support/privacy">Google Firebase Analytics</a> may receive app instance identifiers, device details and usage events to help us improve the app. For example, the app records that a journal was created or a habit completed without adding the entry text to that event. Apple may share diagnostic reports depending on your settings.</p>
      <h2>Retention, deletion and security</h2>
      <p>Local records persist until removed or overwritten. Delete individual entries where available. Deleting the app may remove local data, depending on iOS behavior and backups. Offloading can keep data. Manage backups, Apple Calendar records and subscriptions separately. We cannot recover local entries from a planner server.</p>
      <p>If you email us, we use your address and message to respond and retain them as needed to resolve your request or meet legal obligations. Providers may retain transaction, analytics and diagnostic records under their own policies and legal obligations. Deleting the app does not erase those records.</p>
      <p>We rely on iOS app storage protections. Use a device passcode and protect your backups. No storage or transmission method is completely secure.</p>
      <h2>Your rights and international processing</h2>
      <p>Where the GDPR applies, we rely on providing the service you request, legitimate interests such as troubleshooting, legal obligations or consent where required. Providers may process data abroad. Where required, transfers need safeguards such as an adequacy decision or standard contractual clauses.</p>
      <p>Depending on your location, you may request access, correction, deletion or portability, object to or restrict processing, withdraw consent or complain to a data protection authority. California residents may also have rights to know, opt out of sale or sharing, limit certain sensitive data uses and exercise rights without discrimination. Contact us below. We may need to verify your identity and cannot access records held only on your device.</p>
      <h2>Children</h2>
      <p>Parents or guardians who believe a child has provided personal information without required permission can contact us to request review and deletion. Please avoid sending private journal content.</p>
    </>
  );
}
