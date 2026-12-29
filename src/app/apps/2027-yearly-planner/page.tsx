import Image from "next/image";
import Link from "next/link";
import { email, name, path } from "./feature";
import styles from "./planner.module.css";

export const metadata = {
  title: "2027 Yearly Planner: Goals — Digital paper planning for iPhone and iPad",
  description: "Plan your days, track habits and goals, and keep personal journals in a warm digital paper planner for iPhone and iPad.",
  alternates: { canonical: path },
  openGraph: { title: name, description: "Plan your days. Build better habits. Make 2027 yours.", url: path, images: [{ url: path + "/icon.png" }] },
  twitter: { card: "summary_large_image", title: name, description: "A personal digital paper planner for 2027.", images: [path + "/icon.png"] },
};

const faqs = [
  ["Does it work offline?", "Yes. Planner content is stored locally and everyday planning works offline."],
  ["Can I use Apple Calendar?", "You can choose to grant calendar access to see events alongside your plans. You can change access in iOS Settings."],
  ["Is there a subscription?", "The app has free functionality and may offer optional premium subscriptions. Available plans and prices appear in the app before purchase."],
  ["Can I use it on iPad?", "Yes, 2027 Yearly Planner is designed for iPhone and iPad."],
];
function Preview({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className={styles.phone} aria-label={`${title} concept preview`}><div className={styles.screen}><small>DEVELOPMENT PREVIEW · REPLACE WITH APP SCREENSHOT</small><strong>{title}</strong>{children}</div></div>;
}
export default function Planner() {
  const schema = { "@context": "https://schema.org", "@type": "SoftwareApplication", name, applicationCategory: "ProductivityApplication", operatingSystem: "iOS, iPadOS", description: "A digital paper planner for calendars, tasks, goals, habits and journals.", image: "https://amatech-alpha.vercel.app" + path + "/icon.png", offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free functionality; optional premium purchases may be available." } };
  return <div className={styles.landing}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className={styles.hero}><div><p className={styles.eyebrow}>PRODUCTIVITY & LIFESTYLE · IPHONE + IPAD</p><Image src={path + "/icon.png"} width={82} height={82} alt="2027 Yearly Planner app icon" className={styles.icon}/><h1>Make room for the year you want.</h1><p className={styles.lead}>Plan your days. Build better habits. Make 2027 yours. A warm digital paper space for everything you want to do and remember.</p><div className={styles.actions}><span className={styles.pending}>App Store link coming soon</span><Link href="#explore">Explore the planner ↓</Link></div></div><Preview title="A week that feels yours"><div className={styles.spiral}>○ ○ ○ ○ ○ ○ ○</div><div className={styles.week}><span>MON<br/>12</span><span>TUE<br/>13</span><span>WED<br/>14</span><span>THU<br/>15</span><span>FRI<br/>16</span></div><p className={styles.note}>Your plans, on paper that feels personal.</p><div className={styles.line}/><div className={styles.line}/><div className={styles.line}/></Preview></section>
    <section id="explore" className={styles.section}><p className={styles.eyebrow}>01 / CALENDAR</p><h2>A little more paper. A lot more possibility.</h2><p>Move between daily, weekly, monthly and agenda views in a spiral-bound planner. Color-coded time blocks, decorative day stamps and Apple Calendar events bring your week together.</p><div className={styles.paperSample}><span>WEEKLY PLANNER</span><b>Monday to Sunday, beautifully laid out.</b><em>Ruled · Grid · Plain</em></div></section>
    <section className={styles.section}><p className={styles.eyebrow}>02 / TODAY + TASKS</p><h2>Give today a clear shape.</h2><p>Start with your top three priorities, see appointments and tasks, check in on habits and reflect at the end of the day. Build checklists with subtasks, recurring tasks and time-based reminders.</p><div className={styles.tiles}><span>Top three priorities</span><span>Quick task creation</span><span>Daily reflection</span></div></section>
    <section className={styles.section}><p className={styles.eyebrow}>03 / MY YEAR</p><h2>See how far you have come.</h2><p>Turn resolutions into goals and milestones. Follow habits through streaks, annual heatmaps and monthly progress reports, then reset each week with intention.</p><div className={styles.heatmap} aria-label="Illustrative habit heatmap preview">{Array.from({length: 70}, (_, i) => <i key={i} style={{opacity: .18 + ((i * 7) % 9) / 11}} />)}</div></section>
    <section className={styles.section}><p className={styles.eyebrow}>04 / JOURNAL</p><h2>A notebook for every side of you.</h2><p>Choose from 30 covers and 37 journal and planner templates. Keep gratitude notes, travel memories, reading lists, dreams or creative writing. Make pages your own with typography, sticky notes and movable stickers.</p><div className={styles.covers}><span>little moments</span><span>places & pages</span><span>dear 2027</span></div></section>
    <section className={styles.section}><p className={styles.eyebrow}>05 / PERSONALIZE</p><h2>Make it unmistakably yours.</h2><p>Choose notebook backgrounds, ruled, grid or plain paper, fonts and pastel details. Home Screen widgets keep your plans close, even before you open the app.</p><div className={styles.swatches}><i/><i/><i/><i/></div></section>
    <section className={styles.section}><p className={styles.eyebrow}>GOOD TO KNOW</p><h2>Frequently asked questions</h2><div className={styles.faq}>{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <section className={styles.final}><h2>Ready to make 2027 yours?</h2><p>Bring your plans, goals and everyday moments into one beautiful place.</p><span className={styles.pending}>App Store link coming soon</span><p><Link href={path + "/privacy"}>Privacy Policy</Link> · <Link href={path + "/terms"}>Terms of Use</Link> · <Link href={path + "/support"}>Support</Link> · <a href={`mailto:${email}`}>{email}</a></p></section>
  </div>;
}
