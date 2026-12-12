import { email, Resources } from "../feature";
import styles from "../drop.module.css";

export const metadata = { title: "Player Support" };

export default function Support() {
  return (
    <article className={styles.document}>
      <p className={styles.label}>Drop Jigsaw Solitaire</p>
      <h1>Player support</h1>
      <h2>Why won’t a picture clear?</h2>
      <p>Arrange all four pieces of the same scene in a 2 × 2 square. Check that the edges line up. You can finish a picture anywhere on the board. Tap two cards to swap them if dragging feels tricky.</p>
      <h2>Why didn’t I get my hint or extra time?</h2>
      <p>During free play, wait for the video to finish and the game to confirm the reward. If no video is available, check your connection and try again later. You can also restart the level.</p>
      <h2>How do I restore Premium?</h2>
      <p>Connect to the internet and use the same store account you used to subscribe. Open the Premium offer in the game and tap <strong>Restore</strong>. If access is still missing, check your subscription status with the store.</p>
      <h2>How do I cancel?</h2>
      <p>Open <a href="https://apps.apple.com/account/subscriptions">Apple subscriptions</a> or <a href="https://play.google.com/store/account/subscriptions">Google Play subscriptions</a>, select Drop Jigsaw Solitaire and follow the cancellation steps. Uninstalling the game does not cancel a subscription.</p>
      <h2>How do I change ad preferences?</h2>
      <p>Open settings on the home screen and select <strong>Ads &amp; privacy choices</strong> to see available options.</p>
      <h2>Contact Mohamed Amakrane</h2>
      <p>Email <a href={"mailto:" + email + "?subject=Drop%20Jigsaw%20Solitaire%20support"}>{email}</a> with your device model, system version, game version and a description of what happened. Include the level number if relevant. Leave out passwords and payment details.</p>
      <Resources />
    </article>
  );
}
