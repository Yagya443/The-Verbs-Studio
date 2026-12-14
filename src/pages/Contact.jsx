import { useState } from "react";

// Contact and Careers share one form. Replace onSubmit with a real request (e.g. Formspree, your API).
export default function Contact({ careers }) {
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <form className="fm">
        <p className="ok">Thank you. We'll be in touch.</p>
      </form>
    );
  }
  const reasons = careers ? ["Architect", "Designer", "Intern"] : ["New project", "Architect", "Interior", "Press", "Other"];
  const a = (i) => ({ className: "ent", style: { "--d": i } });
  return (
    <form className="fm" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <input {...a(0)} name="n" placeholder="Name*" required aria-label="Name" />
      <input {...a(1)} name="l" placeholder="Last Name*" required aria-label="Last name" />
      <input {...a(2)} name="e" type="email" placeholder="Email*" required aria-label="Email" />
      {careers
        ? <input {...a(3)} name="p" placeholder="Portfolio / CV link*" required aria-label="Portfolio" />
        : <input {...a(3)} name="c" placeholder="Company" aria-label="Company" />}
      <select {...a(4)} name="r" required aria-label={careers ? "Position" : "Reason"} defaultValue="">
        <option value="">{careers ? "Position*" : "Reason*"}</option>
        {reasons.map((o) => <option key={o}>{o}</option>)}
      </select>
      <button {...a(5)}>Send</button>
    </form>
  );
}
