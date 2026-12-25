import { VisionFeature } from "./feature";
import { Example } from "./example";
import styles from "./vision.module.css";

export default function VisionBoard() {
  return (
    <>
      <VisionFeature standalone />
      <section className={styles.example} id="example">
        <div>
          <p className={styles.label}>✦ &nbsp; A sample board</p>
          <h2>From a photo to a plan</h2>
          <p>Start with a photo of the coast you’d love to visit. Add it to a board, then break the trip into milestones. Try checking one off here.</p>
          <p>Keep a daily affirmation on your Home Screen with a widget, or set a reminder for the moment you need it.</p>
          <blockquote>“I can explore the world at my own pace.”</blockquote>
        </div>
        <Example />
      </section>
      <p className="text-sm text-center text-white/75">After onboarding, Vision requires a monthly or yearly Studio subscription.</p>
    </>
  );
}
