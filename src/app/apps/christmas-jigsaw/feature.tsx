import Image from "next/image";
import Link from "next/link";
import styles from "./jigsaw.module.css";

export const path = "/apps/christmas-jigsaw";
export const email = "mohamedamakrane777@gmail.com";

export function Resources() {
  return (
    <nav className={styles.links} aria-label="Christmas Jigsaw">
      <Link href={path + "/privacy"}>Privacy Policy</Link>
      <Link href={path + "/terms"}>Terms of Use</Link>
      <Link href={path + "/support"}>Support</Link>
      <a href={path + "/app-ads.txt"}>app-ads.txt</a>
    </nav>
  );
}

export function JigsawFeature({ standalone = false }) {
  const Heading = standalone ? "h1" : "h3";
  return (
    <article className={styles.feature}>
      <div className={styles.copy}>
        <Image className={styles.icon} src={path + "/icon.png"} width={96} height={96} alt="" />
        <div className={styles.label}>Puzzle game &nbsp; / &nbsp; iPhone &amp; iPad</div>
        <Heading>Christmas Jigsaw</Heading>
        <p>Swap tiles to bring snowy villages and gingerbread cottages to life. Start with 15 free levels and unwrap a new Daily Gift puzzle every day.</p>
        <Link className={styles.button} href={standalone ? "#pass" : path}>
          {standalone ? "Explore Winter Pass ↓" : "Explore the game ↗"}
        </Link>
      </div>
      <div className={styles.phones}>
        <Image src={path + "/02.png"} width={320} height={695} alt="A fox curled up beside a lantern on the puzzle board" />
        <Image src={path + "/01.png"} width={320} height={695} alt="Gingerbread cottage puzzle with a tile being moved" />
      </div>
      {!standalone && <Resources />}
    </article>
  );
}
