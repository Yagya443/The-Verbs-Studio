import { useEffect, useState } from "react";

// Tiny hash router: "#/projects/interior-1" -> { k: "projects", s: "interior-1" }
export const parse = (h) => {
  const [, k = "", s = ""] = (h || "#/").slice(1).split("/");
  return { k, s };
};

export default function useHash() {
  const [h, setH] = useState(() => location.hash || "#/");
  useEffect(() => {
    const f = () => setH(location.hash || "#/");
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  return h;
}
