import Link from "next/link";
import Image from "next/image";
import { path, Resources } from "./feature";
import styles from "./jigsaw.module.css";

export const metadata = {
  title: { default: "Christmas Jigsaw: Cozy Puzzle", template: "%s | Christmas Jigsaw" },
  description: "A winter picture puzzle for iPhone and iPad. Explore Christmas Jigsaw, Winter Pass and player support.",
  icons: { icon: path + "/icon.png", apple: path + "/icon.png" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className={styles.shell}>
      <header>
        <Link href="/#apps">← Amatech Apps</Link>
        <Link href={path}>
          <Image width={32} height={32} src={path + "/icon.png"} alt="" />
          Christmas Jigsaw
        </Link>
      </header>
      {children}
      <Resources />
    </main>
  );
}
