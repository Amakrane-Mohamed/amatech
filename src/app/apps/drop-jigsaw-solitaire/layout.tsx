import Link from "next/link";
import { path } from "./feature";
import styles from "./drop.module.css";

export const metadata = {
  title: { default: "Drop Jigsaw Solitaire | Amatech", template: "%s | Drop Jigsaw Solitaire" },
  description: "Swap cards and clear five pictures against the clock in Drop Jigsaw Solitaire for iOS and Android.",
  icons: { icon: path + "/icon.png", apple: path + "/icon.png" },
};

export default function DropLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className={styles.shell}>
      <nav className={styles.top} aria-label="Drop Jigsaw Solitaire navigation">
        <Link href="/#apps">← Amatech Apps</Link>
        <Link href={path}>Drop Jigsaw Solitaire</Link>
      </nav>
      {children}
    </main>
  );
}
