import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ImageBox from "./ImageBox";

/*
 Endless vertical image column driven by wheel / touch / keys.
 Speed makes images skew, stretch and blur slightly (the "warp" effect).
 items: [{ src, label, lab, href, ar, rot, front, w(W), x(W,w), gap(H) }]
 front:true images are drawn in front of the studio name (portal into #fr).
*/
const buildLayout = (items, W, H) => {
  let list = items.slice();
  const total = (l) => l.reduce((s, it) => s + it.w(W) / it.ar + it.gap(H), 0);
  let guard = 0;
  while (total(list) < H * 2.4 && guard++ < 8) list = list.concat(items);
  let y = 0;
  const nodes = list.map((it, i) => {
    const w = it.w(W), h = w / it.ar;
    const n = { it, i, w, h, y, x: it.x(W, w) };
    y += h + it.gap(H);
    return n;
  });
  return { nodes, total: y };
};

export default function InfiniteColumn({ items, delay = 300 }) {
  const [size, setSize] = useState({ W: innerWidth, H: innerHeight });
  const [fr, setFr] = useState(null);
  const refs = useRef([]);

  useEffect(() => {
    setFr(document.getElementById("fr"));
    const f = () => setSize({ W: innerWidth, H: innerHeight });
    addEventListener("resize", f);
    return () => removeEventListener("resize", f);
  }, []);

  const lay = useMemo(() => buildLayout(items, size.W, size.H), [items, size]);

  useEffect(() => {
    const { nodes, total } = lay;
    const H = size.H;
    let p = 0, tp = 0, sv = 0, go = 0, en = H * 1.15, raf, timer, ty0 = null, alive = true;

    const tick = () => {
      if (!alive) return;
      if (go === 0) { go = 1; timer = setTimeout(() => (go = 2), delay); }
      const dv = (tp - p) * 0.07;
      p += dv;
      const e0 = en;
      if (go === 2) en *= 0.94;
      sv += (dv + (e0 - en) - sv) * 0.15;
      const vs = Math.max(-70, Math.min(70, sv));
      const a = Math.abs(vs);
      nodes.forEach((n, i) => {
        const d = refs.current[i];
        if (!d) return;
        let y = (((n.y - p) % total) + total) % total;
        if (y > total - n.h) y -= total;
        y += en;
        if (y > H || y + n.h < 0) { d.style.display = "none"; return; }
        d.style.display = "block";
        d.style.transform = `translate3d(${n.x}px,${y}px,0) skewY(${(n.it.rot || 0) + vs * 0.12}deg) scaleY(${1 + a * 0.006})`;
        d.style.filter = a > 0.8 ? `blur(${Math.min(a * 0.18, 6)}px)` : "none";
        const ig = d.querySelector("img");
        if (ig) ig.style.transform = `translateY(${vs * -0.6}px) scale(1.14)`;
      });
      raf = requestAnimationFrame(tick);
    };
    tick();

    const wh = (e) => { e.preventDefault(); tp += e.deltaY * (e.deltaMode === 1 ? 30 : 1); };
    const ts = (e) => { ty0 = e.touches[0].clientY; };
    const tm = (e) => {
      if (ty0 == null) return;
      const y = e.touches[0].clientY;
      tp += (ty0 - y) * 1.6;
      ty0 = y;
    };
    const te = () => { ty0 = null; };
    const kd = (e) => {
      const k = { ArrowDown: 120, ArrowUp: -120, PageDown: H * 0.8, PageUp: -H * 0.8, " ": H * 0.8 }[e.key];
      if (k) { e.preventDefault(); tp += k; }
    };
    addEventListener("wheel", wh, { passive: false });
    addEventListener("touchstart", ts, { passive: true });
    addEventListener("touchmove", tm, { passive: true });
    addEventListener("touchend", te);
    addEventListener("keydown", kd);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      removeEventListener("wheel", wh);
      removeEventListener("touchstart", ts);
      removeEventListener("touchmove", tm);
      removeEventListener("touchend", te);
      removeEventListener("keydown", kd);
    };
  }, [lay, delay]);

  const render = (n) => {
    const { it } = n;
    const props = {
      key: n.i,
      ref: (el) => (refs.current[n.i] = el),
      className: "inn",
      style: { width: n.w, display: "none" },
      "data-lab": it.lab || "",
    };
    const inner = <ImageBox src={it.src} ar={it.ar} label={it.label} />;
    return it.href ? <a {...props} href={it.href}>{inner}</a> : <div {...props}>{inner}</div>;
  };

  return (
    <>
      <div className="inf" aria-label="Image gallery, scroll">
        {lay.nodes.filter((n) => !n.it.front).map(render)}
      </div>
      {fr && createPortal(lay.nodes.filter((n) => n.it.front).map(render), fr)}
    </>
  );
}
