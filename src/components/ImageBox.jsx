import { forwardRef, useState } from "react";
import { IMG } from "../data/content";

// Image with a graceful placeholder: if the file is missing, the green box stays.
const ImageBox = forwardRef(function ImageBox(
  { src, ar, label = "", className = "", style, ...rest },
  ref
) {
  const [ok, setOk] = useState(true);
  return (
    <div
      ref={ref}
      className={`im ${className}`.trim()}
      style={{ aspectRatio: ar, ...style }}
      role="img"
      aria-label={label || "Image"}
      {...rest}
    >
      <em>{label || src.split("/").pop()}</em>
      {ok && <img loading="lazy" decoding="async" alt="" src={IMG + src} onError={() => setOk(false)} />}
    </div>
  );
});

export default ImageBox;
