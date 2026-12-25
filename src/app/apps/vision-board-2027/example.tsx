"use client";

import { useState } from "react";
import styles from "./vision.module.css";

const steps = ["Pick a destination", "Set a travel budget", "Book the trip", "Pack my bags"];

export function Example() {
  const [done, setDone] = useState([true, false, false, false]);
  const count = done.filter(Boolean).length;
  return (
    <div className={styles.goal}>
      <h3>My first solo trip</h3>
      <progress aria-label="Trip progress" value={count} max={steps.length} />
      <p aria-live="polite">{count} of {steps.length} milestones complete</p>
      {steps.map((step, i) => (
        <label key={step}>
          <input type="checkbox" checked={done[i]} onChange={() =>
            setDone(current => current.map((value, index) => index === i ? !value : value))
          } />
          {step}
        </label>
      ))}
    </div>
  );
}
