import Image from "next/image";
import Link from "next/link";
import { PlannerLinks, email, name, path } from "./feature";
import styles from "./planner.module.css";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://amatech-alpha.vercel.app"),
  title: { default: name, template: "%s | " + name },
  icons: { icon: path + "/icon.png" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className={styles.paper}>
      <article>
        <Link href="/#apps">← Amatech Apps</Link>
        <header><Image src={path + "/icon.png"} width={52} height={52} alt="" />{name}</header>
        {children}
        <h2>Contact and updates</h2>
        <p>We’ll post revisions here with a new date and provide additional notice when required. For questions or privacy requests, email Mohamed Amakrane at <a href={"mailto:" + email}>{email}</a>.</p>
        <nav aria-label="Planner resources"><PlannerLinks /></nav>
      </article>
    </main>
  );
}
