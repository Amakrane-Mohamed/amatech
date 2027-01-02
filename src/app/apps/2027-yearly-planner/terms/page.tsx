import { Dates, Updates } from "../legal";
import Link from "next/link";
import { path } from "../feature";

export const metadata = {
  title: "Terms of Use",
  description: "Terms for 2027 Yearly Planner, including Apple billing, renewals, cancellation, purchase restoration and local backups.",
  alternates: { canonical: path + "/terms-of-use" },
};

export default function Terms() {
  return (
    <>
      <h1>Terms of Use</h1>
      <Dates />
      <p>By using 2027 Yearly Planner: Goals, you agree to these terms. You must be able to accept them under local law or have a parent or guardian’s permission where required. If you disagree, please stop using the app.</p>
      <h2>1. License and your content</h2>
      <p>The app helps you schedule appointments, manage tasks, track goals and habits, and keep journals. Apple’s <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standard Licensed Application End User License Agreement</a> (EULA) governs the nontransferable license to use the app on permitted Apple devices. These terms supplement that license. The applicable EULA controls any conflict about the license, subject to mandatory law.</p>
      <p>You are responsible for the content you add and must have the right to use it. You keep ownership of your original entries. The developer and licensors retain rights to the software, artwork and templates. Use the app lawfully, respect others’ rights and do not redistribute the app or bypass purchase restrictions except as permitted by law.</p>
      <h2>2. Free features and subscriptions</h2>
      <p>Basic planning is free. Optional premium features require a monthly or annual auto-renewable subscription. Pricing varies by region. Trials and promotional offers apply only when shown and subject to the displayed eligibility conditions. Check the purchase screen for included features, local price, billing period and any eligible trial or introductory offer before confirming.</p>
      <p>Apple bills your Apple Account at confirmation or after a free trial, as applicable. Subscriptions renew automatically at the displayed renewal rate unless canceled at least 24 hours before the period ends. Apple charges your Apple Account for renewal within 24 hours before the current period expires. Cancel a trial at least 24 hours before it ends to avoid being charged. Trial access may end immediately on cancellation.</p>
      <h2>3. Cancel, restore or request a refund</h2>
      <p><a href="https://apps.apple.com/account/subscriptions">Manage or cancel your subscription in Apple Account settings</a>. Deleting the app does not cancel billing. Paid access generally continues through the paid term. Choose Restore purchases in the app using the original Apple Account to recover eligible purchases. This does not restore planner entries. <a href="https://reportaproblem.apple.com/">Request a refund from Apple</a>. Eligibility depends on Apple’s rules and applicable law.</p>
      <h2>4. Permissions and backups</h2>
      <p>Calendar events may be incomplete or outdated if permissions change or calendar sync fails. Local notifications and reminders depend on iOS permissions. Device settings, system limits and outages can delay or prevent alerts. Keep a separate reminder for critical deadlines. Maintain backups of important entries. Deleting the app, losing your device or a storage failure may permanently erase local records.</p>
      <p>Apple services and, when enabled, RevenueCat and Firebase have separate policies. See our <Link href={path + "/privacy-policy"}>Privacy Policy</Link> for details.</p>
      <h2>5. Changes and termination</h2>
      <p>Updates may change features or device requirements. Maintenance or outages can interrupt services. Availability and prices may change. Apple handles subscription price notices and consent where required. You may stop using the app at any time. You or the licensor may terminate the license. Your rights end automatically if you breach the Standard EULA. On termination, stop using the app and manage subscriptions separately.</p>
      <h2>6. Reliability and liability</h2>
      <p>To the extent permitted by law, the app is provided as available without implied warranties or guarantees of uninterrupted or error-free operation. To that extent, the developer disclaims liability for indirect or consequential losses, including those arising from lost entries or missed reminders. Mandatory warranties, consumer remedies and liabilities that cannot legally be excluded remain unaffected.</p>
      <h2>7. Law and jurisdiction</h2>
      <p>The applicable EULA’s governing law and court provisions apply to licensing disputes within its scope. Otherwise, applicable law determines the governing law and competent courts. You retain any mandatory consumer protections and local court rights.</p>
      <Updates section={8} />
    </>
  );
}
