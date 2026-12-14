import { useEffect, useRef } from "react";

// Counter + progress line, then five strips lift away (CSS). The wordmark itself
// animates in on top (body.ld), so there is no second copy to misalign.
export default function Preloader({ onDone }) {
  const cn = useRef(null);
  useEffect(() => {
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 1900);
      if (cn.current) cn.current.textContent = String(Math.round(k * 100)).padStart(3, "0");
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const id = setTimeout(onDone, 3700);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(id);
    };
  }, []);
  return (
    <div className="pl" id="pl" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((k) => (
        <i key={k} className="st" style={{ "--k": k }} />
      ))}
      <div className="cn" ref={cn}>000</div>
      <i className="ln" />
    </div>
  );
}
