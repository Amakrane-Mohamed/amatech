import { email } from "../feature";
import styles from "../jigsaw.module.css";

export const metadata = { title: "Player Support" };

export default function Support() {
  return (
    <article className={styles.document}>
      <div className={styles.label}>Christmas Jigsaw</div>
      <h1>Player support</h1>
      <h2>How do I restore Winter Pass?</h2>
      <p>Connect to the internet and check that you’re using the Apple Account that made the purchase. Open Winter Pass in the game and tap Restore. If access is still missing, check your Apple purchase history and contact us.</p>
      <h2>How do I stop monthly renewal?</h2>
      <p>Open <a href="https://apps.apple.com/account/subscriptions">Apple’s subscription manager</a>, select Christmas Jigsaw and tap Cancel Subscription. You can also go to Settings on your device, tap your name, then Subscriptions. Deleting the app won’t cancel your plan. Lifetime purchases don’t renew.</p>
      <h2>Will I lose my progress?</h2>
      <p>The game saves progress on your device. If a puzzle freezes, close and reopen the app first. Avoid reinstalling it while troubleshooting because that can erase your progress.</p>
      <h2>Still need help?</h2>
      <p>Email <a href={"mailto:" + email + "?subject=Christmas%20Jigsaw%20support"}>{email}</a> with your device model, system version, game version and what happened. Leave out passwords and payment details.</p>
    </article>
  );
}
