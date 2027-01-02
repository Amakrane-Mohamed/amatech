import Image from "next/image";
import Link from "next/link";
import { PlannerLinks, name, icon } from "./feature";
import styles from "./planner.module.css";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://amatech-alpha.vercel.app"),
  title: { default: name, template: "%s | " + name },
  icons: { icon: icon },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className={styles.paper}>
      <article>
        <Link href="/#apps">← Amatech Apps</Link>
        <header><Image src={icon} width={52} height={52} alt="" />{name}</header>
        {children}
        <nav aria-label="Planner resources"><PlannerLinks /></nav>
      </article>
    </main>
  );
}
