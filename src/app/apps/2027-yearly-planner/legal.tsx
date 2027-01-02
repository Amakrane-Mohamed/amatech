import { email } from "./feature";

export function Dates() {
  const date = <time dateTime="2027-01-02">January 2, 2027</time>;
  return <p>Effective date {date}<br />Last updated {date}</p>;
}

export function Updates({ section }: { section: number }) {
  return <>
    <h2>{section}. Changes and contact</h2>
    <p>We’ll post revisions here with a new date and provide additional notice or seek consent when required. For questions or privacy requests, email the developer, Mohamed Amakrane, at <a href={"mailto:" + email}>{email}</a>.</p>
  </>;
}
