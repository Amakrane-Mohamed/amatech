import { email } from "../feature";
import styles from "../jigsaw.module.css";

export const metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <article className={styles.document}>
      <div className={styles.label}>Christmas Jigsaw</div>
      <h1>Privacy Policy</h1>
      <p>You can play without creating a game account. This policy covers the iPhone and iPad game and its purchase, advertising and support services.</p>
      <h2>On your device</h2>
      <p>The game saves your player name, avatar, music, sound and vibration settings, tutorial and terms choices, level progress, scores, Daily Gift progress and Winter Pass status locally. Removing the app or clearing its data can erase this progress. Restoring a purchase restores access, not your puzzle history.</p>
      <h2>Advertising and consent</h2>
      <p>Free play includes Google AdMob ads. Google’s SDK may process your IP address, approximate location, device identifiers, ad interactions and diagnostic data to deliver and measure ads, prevent fraud and diagnose errors. Personalization depends on your choices and applicable settings.</p>
      <p>The game checks whether Google requires a consent form. Where available, open Settings in the game and choose Ad Privacy Options to change your choices. Winter Pass removes ads. See <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.</p>
      <h2>Purchases</h2>
      <p>Apple handles billing. RevenueCat uses a generated app user ID, purchase records and device information to check subscription status and restore access. These services process information outside your device. See the privacy policies of <a href="https://www.apple.com/legal/privacy/">Apple</a> and <a href="https://www.revenuecat.com/privacy">RevenueCat</a> for their practices and retention terms.</p>
      <h2>Support and privacy requests</h2>
      <p>If you email support, your address and the details you send are used to handle your request. To ask about access or deletion, or raise a concern about a child’s information, contact <a href={"mailto:" + email}>{email}</a>. Please leave out passwords and payment details.</p>
    </article>
  );
}
