const NAV = [
  ["Home", "/"],
  ["about", "/about"],
  ["interior", "/projects"],
  ["architect", "/objects"],
  ["contact", "/contact"],
  ["careers", "/careers"],
];

export default function Header({ k }) {
  return (
    <>
      <a className="lg" href="#/" aria-label="Home">
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" stroke="#d4ad14" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          {/* <circle cx="20" cy="20" r="17" /> */}
          {/* <path d="M13 12l14 3M28 13l-3 14M27 28l-14-3M12 27l3-14" /> */}
        </svg>
      </a>
      <nav id="nav" aria-label="Main">
        {NAV.map(([label, path]) => (
          <a key={path} href={`#${path}`} className={path === "/" + k ? "on" : ""}>
            {label}
            {label === "careers" ? "." : ","}
          </a>
        ))}
      </nav>
    </>
  );
}
