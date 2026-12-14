import { useState } from "react";
import { C } from "../data/content";
import ImageBox from "../components/ImageBox";

const pad = (n) => String(n).padStart(2, "0");

// Preview image that splits in two (name + year in the gap) while hovered
function Split({ p, kind, open }) {
  const year = kind === "projects" ? p.m[3] : p.m[1];
  const half = (pos) => ({ position: "absolute", left: 0, width: "100%", height: "200%", [pos]: 0 });
  return (
    <div className={"sp" + (open ? " open" : "")}>
      <div className="h t"><ImageBox src={p.cover} label={p.n} style={half("top")} /></div>
      <div className="h b"><ImageBox src={p.cover} label={p.n} style={half("bottom")} /></div>
      <div className="mt">{p.n}<span>{year}</span></div>
    </div>
  );
}

// kind = "projects" (Interior) or "objects" (Architect)
export default function ListPage({ kind }) {
  const L = C[kind];
  const isP = kind === "projects";
  const word = isP ? "interior" : "architect";
  const [idx, setIdx] = useState(null);
  const [open, setOpen] = useState(false);
  const sel = idx ?? 0;

  return (
    <>
      <div className="lh">
        <span className="eb2">({word})</span>
        <p>{isP ? "Spaces shaped around the way people live." : "Buildings designed with clarity and craft."}</p>
      </div>
      <div className="bgw bgl" aria-hidden="true">{word}</div>
      <div className="ls">
        <div
          className="pv"
          style={{ opacity: idx === null ? 0 : 1, pointerEvents: idx === null ? "none" : "auto" }}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          {idx !== null && <Split key={idx} p={L[idx]} kind={kind} open={open} />}
        </div>
        <ol>
          {L.map((p, j) => (
            <li key={p.s} className="ent" style={{ "--d": j }} onMouseEnter={() => { setIdx(j); setOpen(false); }}>
              <span className="th"><ImageBox src={p.cover} ar="3/4" label={p.n} /></span>
              <sup>{pad(j + 1)}</sup>
              <a href={`#/${kind}/${p.s}`}>{p.n}</a>
              {p.m.map((m, x) => <small key={x}>{m}</small>)}
              <em className="ar">↗</em>
            </li>
          ))}
        </ol>
      </div>
      <div className="cnt">{pad(sel + 1)} / {pad(L.length)}</div>
    </>
  );
}
