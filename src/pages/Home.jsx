import { useMemo } from "react";
import { C } from "../data/content";
import InfiniteColumn from "../components/InfiniteColumn";

const mob = (W) => W < 760;
const AR = [0.78, 1.35, 0.9, 1.15, 0.72, 1.5, 1, 0.85];
const XS = [0.08, 0.58, 0.33, 0.74, 0.18, 0.46, 0.66, 0.26];
const WS = [0.17, 0.22, 0.15, 0.2, 0.14, 0.24, 0.16, 0.19];
const GAP = [0.28, 0.12, 0.34, 0.18, 0.3, 0.1, 0.26, 0.2];

export default function Home({ delay }) {
  const items = useMemo(
    () =>
      C.home.map((src, i) => {
        const p = C.projects[i % C.projects.length];
        const k = i % 8;
        return {
          src,
          label: "Image " + (i + 1),
          lab: p.n,
          href: "#/projects/" + p.s,
          ar: AR[k],
          front: i % 2 === 1,
          rot: i % 2 ? -0.8 : 0.8,
          w: (W) => (mob(W) ? W * (0.34 + WS[k]) : W * WS[k] * 1.15),
          x: (W, w) => Math.min(W - w - 8, W * XS[k]),
          gap: (H) => H * GAP[k],
        };
      }),
    []
  );
  return <InfiniteColumn items={items} delay={delay} />;
}
