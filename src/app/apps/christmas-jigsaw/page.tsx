import Link from "next/link";
import { JigsawFeature, path } from "./feature";
import styles from "./jigsaw.module.css";

export default function Game() {
  return (
    <>
      <JigsawFeature standalone />
      <section className={styles.pass} id="pass">
        <div>
          <div className={styles.label}>Optional upgrade</div>
          <h2>Winter Pass</h2>
          <p>Unlock all 100 levels and remove ads. The Daily Gift stays free with or without a pass.</p>
        </div>
        <div>
          <h3>Monthly</h3>
          <p>Renews each month until you cancel through Apple.</p>
          <h3>Lifetime</h3>
          <p>Pay once for permanent access. No recurring charge.</p>
          <Link href={path + "/support"}>Manage or restore a purchase →</Link>
        </div>
      </section>
    </>
  );
}
