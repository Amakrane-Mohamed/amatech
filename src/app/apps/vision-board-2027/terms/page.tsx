import Link from "next/link";
import { email, name, path, support } from "../info";
import styles from "../vision.module.css";

export const metadata = { title: "Terms of Use", description: "Vision Board licensing, Studio subscriptions and cancellation terms." };

export default function Terms() {
  return (
    <article className={styles.doc}>
      <p className={styles.label}>{name}</p>
      <h1>Terms of Use</h1>
      <p>Mohamed Amakrane · Updated December 25, 2026</p>
      <p>These terms cover your use of {name}, published by Mohamed Amakrane. The app is licensed under <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple’s Standard End User License Agreement</a>.</p>
      <h2>Your boards and goals</h2>
      <p>Use Vision for personal planning and reflection. Only import or share content you have permission to use. Respect the privacy of people in your photos. Goal tracking and affirmations cannot guarantee a particular outcome.</p>
      <h2>Studio membership</h2>
      <p>After onboarding, you need an active Studio subscription to use the app. Choose a monthly or yearly plan. Check the price, renewal date and any trial offer on Apple’s confirmation screen before subscribing.</p>
      <p>Apple bills your account. Subscriptions renew automatically unless canceled. If you accept a free trial, it converts to a paid subscription unless you cancel before the trial deadline shown by Apple.</p>
      <h2>Cancellation and refunds</h2>
      <p>Manage or cancel your plan in <a href="https://apps.apple.com/account/subscriptions">Apple subscriptions</a>. Deleting the app or your account does not cancel billing. You can <a href="https://reportaproblem.apple.com/">request a refund from Apple</a>.</p>
      <h2>Data and support</h2>
      <p>Save copies of boards you want to keep before deleting your data. Read our <Link href={path + "/privacy"}>Privacy Policy</Link> for details. For help, email <a href={support}>{email}</a>.</p>
    </article>
  );
}
