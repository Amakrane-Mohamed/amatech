import { email, Resources } from "../feature";
import styles from "../drop.module.css";

export const metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <article className={styles.document}>
      <p className={styles.label}>Drop Jigsaw Solitaire</p>
      <h1>Privacy Policy</h1>
      <p>Updated December 12, 2026</p>
      <p>Mohamed Amakrane publishes Drop Jigsaw Solitaire. This policy covers the mobile game, including its advertising, optional purchases and player support.</p>
      <h2>Playing on your device</h2>
      <p>You can play without creating a game account or entering a name, email address or phone number. The game keeps track of the board and timer during play and saves your music and sound preferences on the device. Clearing app data can reset these settings.</p>
      <h2>Ads and your choices</h2>
      <p>Google AdMob provides ads between levels and optional rewarded videos. Google may process IP addresses, approximate location, device and advertising identifiers, app and ad interactions, diagnostics and performance data to serve and measure ads, analyze performance and prevent fraud.</p>
      <p>Google’s consent tools check whether to show a privacy form before ads can be requested. Personalization depends on the applicable settings and consent choices. To revisit available options, open the game settings and select <strong>Ads &amp; privacy choices</strong>. See <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.</p>
      <h2>Premium purchases</h2>
      <p>Where Premium is available, the store handles billing. RevenueCat can process a generated app user ID, app and device information, purchase receipts, transaction records and subscription status to verify or restore access. This processing can happen when the game checks for an existing subscription.</p>
      <p>Read the privacy policies of <a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy">Google</a> and <a href="https://www.revenuecat.com/privacy/">RevenueCat</a> for information about their handling and retention of data.</p>
      <h2>Retention and requests</h2>
      <p>Device preferences can remain until you clear the app’s data or remove it. Removing the game does not delete the store’s transaction history or cancel a subscription. Service providers retain records according to their own practices and legal obligations.</p>
      <p>If you email support, your address and the details you provide are used to respond. For privacy questions, access or deletion requests, or concerns about a child’s information, contact Mohamed Amakrane at <a href={"mailto:" + email}>{email}</a>.</p>
      <Resources />
    </article>
  );
}
