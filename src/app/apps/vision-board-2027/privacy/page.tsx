import { email, name, support } from "../info";
import styles from "../vision.module.css";

export const metadata = { title: "Privacy Policy", description: "How Vision Board handles photos, journal entries, app activity and subscriptions." };

export default function Privacy() {
  return (
    <article className={styles.doc}>
      <p className={styles.label}>{name}</p>
      <h1>Privacy Policy</h1>
      <p>Mohamed Amakrane · Updated December 25, 2026</p>
      <h2>Your journal and photos</h2>
      <p>Vision stores your name, boards, goals, mood, favorites and imported photos on your device. We do not upload your journal entries or photos to Firebase or RevenueCat. Device backups may include app data, depending on your settings.</p>
      <p>You choose which photos to import. The app shares selected images and text with its widget on your device. Reminders may show affirmations on your Lock Screen. You can turn reminders off in Settings. Saving or sharing an image creates a separate copy.</p>
      <h2>Account and app activity</h2>
      <p>Firebase Authentication assigns an anonymous ID at first launch. We use Firebase Analytics and Cloud Firestore to understand screen visits, time spent on each screen, onboarding choices, reminder setup, plan selections and checkout results. We record whether you entered a name, without including the name, journal text or photos in analytics.</p>
      <p>We may link activity to your RevenueCat customer ID and subscription status. Apple handles billing. RevenueCat uses your identifier, purchase history and subscription status to verify access, restore purchases and report subscription activity. We do not receive your card number.</p>
      <h2>External services</h2>
      <p>Pinterest searches open outside Vision and send your search words to Pinterest. See the privacy information from <a href="https://policy.pinterest.com/en/privacy-policy">Pinterest</a>, <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy/">RevenueCat</a> and <a href="https://www.apple.com/legal/privacy/">Apple</a>.</p>
      <h2>Retention and deletion</h2>
      <p>Choose <strong>Delete account and data</strong> in the app’s Settings or its pre-subscription privacy screen. This removes your anonymous Firebase account, Firestore activity, local journal, imported copies, reminders and widget data. Manage exported images, backups and Apple subscriptions separately. Providers may retain analytics and transaction records under their own retention policies.</p>
      <p>For access or deletion requests, email <a href={support}>{email}</a>. We use your address and message to respond.</p>
    </article>
  );
}
