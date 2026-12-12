import Link from "next/link";
import { path } from "../feature";
import styles from "../jigsaw.module.css";

export const metadata = { title: "Terms of Use" };

export default function Terms() {
  return (
    <article className={styles.document}>
      <div className={styles.label}>Christmas Jigsaw</div>
      <h1>Terms of Use</h1>
      <p>These terms describe play and optional purchases in Christmas Jigsaw on iPhone and iPad. Your use of the app is also subject to the license shown on its App Store listing. See <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple’s standard app license</a>.</p>
      <h2>Free play</h2>
      <p>The first 15 campaign levels and the Daily Gift puzzle are free with ads. Progress is saved locally and may be lost if you delete the game.</p>
      <h2>Winter Pass</h2>
      <p>Both options remove ads and unlock all 100 campaign levels. Apple displays the price in your region before you confirm and charges your Apple Account at purchase.</p>
      <p><strong>Monthly.</strong> Your subscription renews automatically each month unless canceled. Cancel at least 24 hours before renewal to avoid the next charge. You retain access through the paid period.</p>
      <p><strong>Lifetime.</strong> This is a single purchase with no automatic renewal. If you switch from monthly, check your existing subscription separately.</p>
      <h2>Cancellation and refunds</h2>
      <p>Use <a href="https://apps.apple.com/account/subscriptions">Apple’s subscription settings</a> to manage or cancel your plan. Deleting the game does not cancel it. You can <a href="https://reportaproblem.apple.com/">request a refund from Apple</a>. Eligibility depends on Apple’s review and applicable law.</p>
      <h2>Help and privacy</h2>
      <p>Visit <Link href={path + "/support"}>player support</Link> for help restoring purchases. The <Link href={path + "/privacy"}>Privacy Policy</Link> explains how the game handles your information.</p>
    </article>
  );
}
