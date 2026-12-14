import { C } from "../data/content";
import Reveal from "../components/Reveal";
import ListPage from "./ListPage";

export default function ProjectDetail({ kind, slug }) {
  const L = C[kind];
  const i = L.findIndex((x) => x.s === slug);
  if (i < 0) return <ListPage kind={kind} />;
  const p = L[i];
  const next = L[(i + 1) % L.length];
  return (
    <div className="sc">
      <h1 className="ent" style={{ "--d": 0 }}>{p.n}</h1>
      <p className="d ent" style={{ "--d": 1 }}>
        {p.d}
        <br />
        <span style={{ color: "var(--g2)", fontSize: 12 }}>{p.m.join(" · ")}</span>
      </p>
      <Reveal src={p.cover} ar="3/4" label="Cover" />
      {p.imgs.map((f, j) => (
        <Reveal key={f} src={`${kind}/${p.s}/${f}`} ar={j % 2 ? "1" : ".8"} label={`${p.n} ${j + 1}`} />
      ))}
      <h1 style={{ marginTop: 40 }}>
        <a href={`#/${kind}/${next.s}`}>Next: {next.n} →</a>
      </h1>
    </div>
  );
}
