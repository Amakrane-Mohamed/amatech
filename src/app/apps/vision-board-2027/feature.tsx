import Image from "next/image";
import Link from "next/link";
import { description, path, support } from "./info";
import styles from "./vision.module.css";

export function Resources() {
  return (
    <nav className={styles.links} aria-label="Vision Board resources">
      <Link href={path + "/privacy"}>Privacy Policy</Link>
      <Link href={path + "/terms"}>Terms of Use</Link>
      <a href={support}>Support</a>
    </nav>
  );
}

export function VisionFeature({ standalone = false }) {
  const Heading = standalone ? "h1" : "h3";
  return (
    <article className={styles.hero}>
      <div>
        <p className={styles.label}>✦ &nbsp; Personal growth &nbsp; / &nbsp; iOS</p>
        <Heading>Vision Board <em>2027 Goal Tracker</em></Heading>
        <p className={styles.description}>{description}</p>
        <Link className={styles.action} href={standalone ? "#example" : path}>
          {standalone ? "Try a sample goal ↓" : "Explore the app ↗"}
        </Link>
        {!standalone && <Resources />}
      </div>
      <div className={styles.board} aria-hidden="true">
        {["coast", "plane", "journal", "roses"].map((photo) => (
          <div key={photo}>
            <Image src={path + "/" + photo + ".jpg"} fill sizes="(max-width: 760px) 40vw, 240px" alt="" />
          </div>
        ))}
        <Image className={styles.icon} src={path + "/icon.png"} width={1254} height={1254}
          sizes="(max-width: 760px) 35vw, 200px" alt="" />
      </div>
    </article>
  );
}
