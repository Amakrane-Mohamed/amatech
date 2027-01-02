import { readdirSync } from "node:fs";
import Image from "next/image";
import { icon, name, path } from "./feature";
import styles from "./planner.module.css";

const description = "Plan days and weeks offline, track habits and annual goals, and keep a personal journal on iPhone and iPad. Coming soon from Mohamed Amakrane.";

export const metadata = {
  title: { absolute: name + " for iPhone and iPad | Amatech" },
  description,
  alternates: { canonical: path },
  openGraph: { title: name, description, url: path, images: [icon] },
};

const features = [
  ["Daily and weekly plans", "Turn today’s tasks into a to-do list. Check off each item and look ahead to the rest of the week."],
  ["Monthly and yearly calendars", "See deadlines across the year, then open a month to plan around them. Connect Apple Calendar to see events alongside your plans."],
  ["Annual goals and habits", "Break a goal into milestones. Log habits and follow the patterns in colorful activity heatmaps."],
  ["Personal journal", "Write a daily reflection and personalize your notebooks with covers, themes and stickers."],
  ["Reminders and widgets", "Set custom reminders, allow local notifications and add Home Screen widgets to see your plans at a glance."],
  ["Offline planning", "Keep writing and organizing your day without a connection. Choose from multiple interface languages."],
];

export default function Planner() {
  // Use descriptive filenames such as "01-weekly-planning.png" for captions.
  const folder = "/apps/2027-yearly-planner";
  const screenshots = readdirSync("public" + folder)
    .filter(file => /\.(png|jpe?g|webp)$/i.test(file) && file !== "icon.png")
    .sort();
  return <>
    <section className={styles.intro}>
      <div className={styles.actions}>
        <Image src={icon} width={92} height={92} alt="2027 Yearly Planner app icon" />
        <span className={styles.pending}>Coming Soon</span>
      </div>
      <h1>{name}</h1>
      <p className={styles.lead}>Start with one goal for the year. Give it a place in your week, track the habits that support it and write down what worked.</p>
      <p>Productivity · iPhone and iPad · By Mohamed Amakrane</p>
    </section>
    <section>
      <h2>Inside the planner</h2>
      {screenshots.length ? (
        <div className={styles.gallery}>
          {screenshots.map(file => {
            const caption = file.replace(/^\d+[-_ ]*/, "").replace(/\.\w+$/, "").replace(/[-_]/g, " ");
            return <figure key={file}>
              <figcaption>{caption}</figcaption>
              <a href={folder + "/" + encodeURIComponent(file)}>
                <Image src={folder + "/" + encodeURIComponent(file)} alt={"View full screenshot of " + caption}
                  width={600} height={1200} className={styles.capture} />
              </a>
            </figure>;
          })}
        </div>
      ) : <>
      <p>Concept previews · The final app may look different.</p>
      <div className={styles.gallery}>
        <figure>
          <figcaption>Monday, Jan 4</figcaption>
          <p>✓ Morning walk</p><p>○ Plan the week</p><p>○ Call Sam</p>
        </figure>
        <figure>
          <figcaption>Reading habit</figcaption>
          <div className={styles.activity} aria-hidden="true">
            {Array.from({ length: 35 }, (_, i) => <i key={i} />)}
          </div>
        </figure>
        <figure>
          <figcaption>My journal</figcaption>
          <blockquote>Today I took the long way home and found a little bookstore by the park.</blockquote>
        </figure>
      </div>
      </>}
    </section>
    {features.map(([heading, body]) => <section key={heading}>
      <h2>{heading}</h2><p>{body}</p>
    </section>)}
    <h2>Free and premium plans</h2>
    <p>Start for free. Optional monthly and annual subscriptions renew automatically. You’ll see premium features and local prices before purchase.</p>
    <p>Apple App ID 6854806971</p>
  </>;
}
