import { useEffect, useRef } from "react";

const SEL = "nav a,.ls li a,button,.lg,.fm select,.sc h1 a,.inn[href]";
const RING = ".ls li a,.sc h1 a,.inn[href]";

// Small square cursor. Over nav words it stretches into a gold box (text turns dark);
// over images/projects it becomes a ring with an arrow (+ project name on home images).
export default function Cursor() {
  const cur = useRef(null);
  const bx = useRef(null);
  const xy = useRef(null);

  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    let x = 0, y = 0, tx = -50, ty = -50, hov = null, hvEl = null, raf;
    const b = { x: 0, y: 0, w: 0, h: 0 };
    const mm = (e) => { tx = e.clientX; ty = e.clientY; };
    const mo = (e) => { hov = e.target.closest ? e.target.closest(SEL) : null; };
    addEventListener("mousemove", mm);
    document.addEventListener("mouseover", mo);

    const loop = () => {
      x += (tx - x) * 0.4;
      y += (ty - y) * 0.4;
      const c = cur.current;
      c.style.transform = `translate(${x}px,${y}px)`;
      const h = hov && document.contains(hov) ? hov : null;
      const rg = h && h.matches(RING);
      const bm = h && !rg && h.matches("nav a");
      c.className = "cur" + (rg ? " ring" + (h.dataset.lab ? " lab" : "") : bm ? " box" : "");
      if ((bm ? h : null) !== hvEl) {
        hvEl && hvEl.classList.remove("hv");
        if (bm) h.classList.add("hv");
        hvEl = bm ? h : null;
      }
      let gx = tx, gy = ty, gw = 0, gh = 0;
      if (bm) {
        const r = h.getBoundingClientRect();
        gx = r.left - 5; gy = r.top; gw = r.width + 10; gh = r.height;
      }
      b.x += (gx - b.x) * 0.3; b.y += (gy - b.y) * 0.3;
      b.w += (gw - b.w) * 0.3; b.h += (gh - b.h) * 0.3;
      const e = bx.current;
      e.style.width = b.w + "px";
      e.style.height = b.h + "px";
      e.style.transform = `translate(${b.x}px,${b.y}px)`;
      e.style.opacity = bm ? 1 : 0;
      xy.current.textContent = h && h.dataset && h.dataset.lab
        ? h.dataset.lab
        : `X ${((tx / innerWidth) * 20).toFixed(3)} Y ${((ty / innerHeight) * 20).toFixed(3)}`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("mousemove", mm);
      document.removeEventListener("mouseover", mo);
    };
  }, []);

  return (
    <>
      <div className="cur" ref={cur}>
        <i className="hz" /><i className="vt" /><i className="sq" />
        <span className="rg">→</span>
        <span className="xy" ref={xy} />
      </div>
      <div id="bx" ref={bx} />
    </>
  );
}
