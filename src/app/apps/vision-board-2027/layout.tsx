import Link from "next/link";
import Image from "next/image";
import { Resources } from "./feature";
import { description, name, path } from "./info";
import styles from "./vision.module.css";

export const metadata = {
  title: { default: name + " | Amatech", template: "%s | " + name },
  description,
  icons: { icon: path + "/icon.png", apple: path + "/icon.png" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className={styles.shell}>
      <header>
        <Link href="/#apps">← Amatech Apps</Link>
        <Link href={path}><Image src={path + "/icon.png"} width={32} height={32} alt="" />Vision Board 2027</Link>
      </header>
      {children}
      <Resources />
    </main>
  );
}
