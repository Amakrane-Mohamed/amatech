import Image from "next/image";
import Link from "next/link";
import styles from "./planner.module.css";

export const name = "2027 Yearly Planner: Goals";
export const path = "/apps/2027-yearly-planner";
export const email = "mohamed.amakrane.dev@gmail.com";

export function PlannerLinks() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 text-sm">
      <Link className="py-3 font-bold hover:underline" href={path}>{name}</Link>
      <Link className="py-3 hover:underline" href={path + "/privacy"} aria-label={name + " Privacy Policy"}>Privacy Policy</Link>
      <Link className="py-3 hover:underline" href={path + "/terms"} aria-label={name + " Terms of Use"}>Terms of Use</Link>
      <Link className="py-3 hover:underline" href={path + "/support"} aria-label={name + " Support"}>Support</Link>
    </div>
  );
}

export function PlannerFeature() {
  return (
    <section id="yearly-planner" className={styles.feature}>
      <Image src={path + "/icon.png"} width={116} height={116} alt="" />
      <div>
        <p>Productivity &amp; Lifestyle · iPhone and iPad</p>
        <h3>{name}</h3>
        <p>Plan your week, check off habits and keep a personal journal in a digital paper planner.</p>
      </div>
      <nav aria-label={name}>
        <Link href={path}>Learn more</Link><Link href={path + "/privacy"}>Privacy Policy</Link>
        <Link href={path + "/terms"}>Terms of Use</Link>
      </nav>
    </section>
  );
}
