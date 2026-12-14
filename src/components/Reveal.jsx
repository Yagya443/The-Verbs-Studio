import { useEffect, useRef, useState } from "react";
import ImageBox from "./ImageBox";

// ImageBox that fades/slides in when scrolled into view
export default function Reveal(props) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <ImageBox ref={ref} className={`reveal${on ? " in" : ""}`} {...props} />;
}
