import { C } from "../data/content";

// Studio name, one <i> per letter so it can animate in on first load
export default function Wordmark() {
  let n = 0;
  const letters = (s) =>
    [...s].map((c) => {
      const i = n++;
      return (
        <i className="ch" key={i} style={{ "--i": i }}>
          {c}
        </i>
      );
    });
  return (
    <div className="wm" aria-hidden="true">
      <span>{letters(C.name[0])}</span>
      <b>{letters(C.name[1])}</b>
    </div>
  );
}
