import { email, path } from "../feature";
export const metadata = { title: "Support", description: "Help with 2027 Yearly Planner calendars, journals, tasks, habits, widgets and purchases.", alternates: { canonical: path + "/support" } };
const items = [
["Getting started", "Open Today for priorities and appointments, Calendar for your schedule, Tasks for checklists, My Year for goals and habits, and Journal for notebooks."],
["Changing calendar views", "Open Calendar and select the daily, weekly, monthly or agenda view."],
["Customizing notebook covers", "Open your notebook library and choose a cover from the available designs."],
["Creating a journal", "Open Journal, create a notebook and choose a template for the pages you want to keep."],
["Adding tasks and reminders", "Create a task in Tasks or Today. Set a time-based reminder in the task details if available."],
["Enabling notifications", "Allow notifications when prompted, or open iOS Settings → Notifications → 2027 Yearly Planner."],
["Connecting Apple Calendar", "Open the planner's calendar settings and grant calendar permission when prompted. You can change permission in iOS Settings."],
["Adding Home Screen widgets", "Touch and hold your Home Screen, tap Edit or +, search for the planner and choose a widget size."],
["Tracking habits", "Create habits in My Year and check them in each day. Review streaks and heatmaps there."],
["Restoring purchases", "Use Restore Purchases in the app with the Apple Account used for the original purchase. This restores eligible access, not local planner content."],
["Cancelling subscriptions", "Manage or cancel your plan in Apple's subscription settings. Removing the app does not cancel billing."],
["Requesting refunds", "Submit a request through Apple's Report a Problem website. Apple decides eligibility under its policies and applicable law."],
["Recovering or deleting local data", "Delete individual entries in the app where available. Reinstalling may remove local content; recovery depends on your device backup. Removing the app does not necessarily remove backups or provider records."],
];
export default function Support(){return <><h1>Planner support</h1><p>Find help for your day, your notebooks and your purchases.</p>{items.map(([q,a])=><section key={q}><h2>{q}</h2><p>{a}{q==="Cancelling subscriptions"&&<> <a href="https://apps.apple.com/account/subscriptions">Open Apple subscriptions</a>.</>}{q==="Requesting refunds"&&<> <a href="https://reportaproblem.apple.com/">Request a refund</a>.</>}</p></section>)}<h2>Contact support</h2><p>Email <a href={`mailto:${email}?subject=2027%20Yearly%20Planner%20support`}>{email}</a>. Include your device model, iOS version and a description of the issue. Please omit passwords, payment details and private journal content.</p></>}
