import Image from "next/image";
import Link from "next/link";
import styles from "./planner.module.css";

export const name = "2027 Yearly Planner: Goals";
export const path = "/apps/yearly-planner";
export const icon = "/apps/2027-yearly-planner/icon.png";
export const email = "mohamed.amakrane.dev@gmail.com";

export function PlannerLinks() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 text-sm">
      <Link className="py-3 font-bold hover:underline" href={path}>{name}</Link>
      <Link className="py-3 hover:underline" href={path + "/privacy-policy"} aria-label={name + " Privacy Policy"}>Privacy Policy</Link>
      <Link className="py-3 hover:underline" href={path + "/terms-of-use"} aria-label={name + " Terms of Use"}>Terms of Use</Link>
      <Link className="py-3 hover:underline" href={path + "/support"} aria-label={name + " Support"}>Support</Link>
    </div>
  );
}

export function PlannerFeature() {
  return (
    <section id="yearly-planner" className={styles.feature}>
      <Image src={icon} width={116} height={116} alt="" />
      <div>
        <p>Productivity · iPhone and iPad · Coming Soon</p>
        <h3>{name}</h3>
        <p>Plan your week, check off habits and keep a personal journal in a digital paper planner.</p>
      </div>
      <nav aria-label={name}>
        <Link href={path}>Learn more</Link><Link href={path + "/privacy-policy"}>Privacy Policy</Link>
        <Link href={path + "/terms-of-use"}>Terms of Use</Link>
      </nav>
    </section>
  );
}
