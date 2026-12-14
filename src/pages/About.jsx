import { useMemo } from "react";
import { C } from "../data/content";
import useMedia from "../hooks/useMedia";
import InfiniteColumn from "../components/InfiniteColumn";
import Reveal from "../components/Reveal";

const AR = [0.8, 0.72, 1, 0.75, 1.2];

export default function About({ delay }) {
  const mobile = useMedia("(max-width:760px)");
  const a = C.about;

  const items = useMemo(
    () =>
      a.imgs.map((src, i) => ({
        src,
        label: "About " + (i + 1),
        ar: AR[i % 5],
        front: i % 2 === 1,
        w: (W) => Math.min(330, W * 0.24),
        x: (W, w) => (W - w) / 2,
        gap: (H) => H * 0.08,
      })),
    [a]
  );

  let d = 0;
  const e = (c = "") => ({ className: (c + " ent").trim(), style: { "--d": d++ } });

  const panel = (
    <div className="ab">
      <span {...e("eb")}>(About us)</span>
      <p {...e("ld")}>{a.text[0]}</p>
      <p {...e()}>{a.text[1]}</p>
      <p {...e()}>{a.text[2]}</p>
      {["Architect", "Interior", "Planner"].map((s, i) => (
        <div key={s} {...e("sv")}><i>0{i + 1}</i>{s}</div>
      ))}
      <p {...e("tk")}>We also provide turnkey solution →</p>
      <div {...e("st")}>
        <div><b>15+</b><span>Years</span></div>
        <div><b>3</b><span>Disciplines</span></div>
        <div><b>1</b><span>Team</span></div>
      </div>
      <div {...e("tm")}>
        {a.team.map((t, i) => (
          <div key={i}>{t[0]}<span>{t[1]}</span></div>
        ))}
      </div>
      <a {...e("ct")} href={`mailto:${C.email}`}>{C.email}</a>
    </div>
  );

  // Phones: one normal scrolling page (text, then stacked photos)
  if (mobile) {
    return (
      <div className="sc abm">
        {panel}
        {a.imgs.map((src, i) => (
          <Reveal key={src} src={src} ar={AR[i % 5]} label={"About " + (i + 1)} />
        ))}
      </div>
    );
  }
  return (
    <>
      {panel}
      <div className="bgw" aria-hidden="true">about</div>
      <InfiniteColumn items={items} delay={delay} />
    </>
  );
}
