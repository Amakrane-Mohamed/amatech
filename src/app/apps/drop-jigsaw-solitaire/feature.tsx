import Image from "next/image";
import Link from "next/link";
import styles from "./drop.module.css";

export const path = "/apps/drop-jigsaw-solitaire";
export const email = "mohamed.amakrane.dev@gmail.com";

export function Resources() {
  return (
    <nav aria-label="Drop Jigsaw Solitaire resources" className={styles.links}>
      <Link href={path + "/privacy"}>Privacy Policy</Link>
      <Link href={path + "/terms"}>Terms of Use</Link>
      <Link href={path + "/support"}>Support</Link>
      <a href="/app-ads.txt">app-ads.txt</a>
    </nav>
  );
}

export function DropFeature({ standalone = false }) {
  const Heading = standalone ? "h1" : "h3";
  return (
    <article className={styles.hero}>
      <div>
        <p className={styles.label}>Puzzle game &nbsp; / &nbsp; iOS &amp; Android</p>
        <Heading>Drop Jigsaw Solitaire</Heading>
        <p>Twenty cards hide five pictures. Swap the pieces, slide matching groups together and clear the board before your two minutes run out.</p>
        <Link className={styles.action} href={standalone ? "#play" : path}>
          {standalone ? "How to play ↓" : "Explore the game ↗"}
        </Link>
        <Resources />
      </div>
      <Image className={styles.art} src={path + "/icon.png"} width={1254} height={1254}
        sizes="(max-width: 720px) 65vw, (max-width: 1200px) 33vw, 400px"
        alt="A blue-eyed kitten peeking through the game’s blue puzzle tiles" />
    </article>
  );
}
