import Link from "next/link";
import { path, Resources } from "../feature";
import styles from "../drop.module.css";

export const metadata = { title: "Terms of Use" };

export default function Terms() {
  return (
    <article className={styles.document}>
      <p className={styles.label}>Drop Jigsaw Solitaire</p>
      <h1>Terms of Use</h1>
      <p>Updated December 12, 2026</p>
      <p>These terms cover Drop Jigsaw Solitaire, published by Mohamed Amakrane. Your use of the game is also subject to the license and store terms that apply to your download.</p>
      <h2>Playing the game</h2>
      <p>Use the game for personal entertainment. Please respect the rights of the creators of the artwork, audio and software. Do not bypass purchase checks or interfere with ad rewards.</p>
      <h2>Free play and rewards</h2>
      <p>Ads may appear between levels. In free play, a hint or 60 extra seconds requires a completed rewarded video. A video may be unavailable, and closing it early may leave the reward unearned. You can restart the level instead.</p>
      <h2>Optional monthly Premium</h2>
      <p>Where available, Premium removes ads and gives access to hints and extra time without rewarded videos while active. Check the price, renewal date and local terms shown by your store before confirming a purchase.</p>
      <p>The store bills your account and the subscription renews monthly unless canceled. Cancel before the renewal deadline shown by your store. Deleting the app does not stop billing.</p>
      <h2>Managing purchases</h2>
      <p>Manage or cancel through <a href="https://apps.apple.com/account/subscriptions">Apple subscriptions</a> or <a href="https://play.google.com/store/account/subscriptions">Google Play subscriptions</a>. For refunds, contact the store that processed your purchase. Applicable consumer rights still apply.</p>
      <p>For help restoring Premium, visit <Link href={path + "/support"}>player support</Link>. See the <Link href={path + "/privacy"}>Privacy Policy</Link> for details about advertising and purchases.</p>
      <Resources />
    </article>
  );
}
