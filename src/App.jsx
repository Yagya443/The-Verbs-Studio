import { useEffect, useRef, useState } from "react";
import { C } from "./data/content";
import useHash, { parse } from "./hooks/useHash";
import Header from "./components/Header";
import Wordmark from "./components/Wordmark";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Home from "./pages/Home";
import About from "./pages/About";
import ListPage from "./pages/ListPage";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import Legal from "./pages/Legal";

function Page({ k, s, delay }) {
  if (k === "projects" || k === "objects") return s ? <ProjectDetail kind={k} slug={s} /> : <ListPage kind={k} />;
  if (k === "about") return <About delay={delay} />;
  if (k === "contact" || k === "careers") return <Contact careers={k === "careers"} />;
  if (k === "legal") return <Legal />;
  return <Home delay={delay} />;
}

export default function App() {
  const hash = useHash();
  const [view, setView] = useState({ hash: null, base: ".15s", delay: 150 });
  const [out, setOut] = useState(false);
  const [loading, setLoading] = useState(true);
  const first = useRef(true);

  // Page change: old page blurs out, then the new one builds itself in.
  // On the very first load we wait for the preloader strips to start lifting.
  useEffect(() => {
    const isFirst = first.current;
    if (!isFirst) setOut(true);
    const t = setTimeout(() => {
      first.current = false;
      setView({ hash, base: isFirst ? ".15s" : ".05s", delay: isFirst ? 150 : 60 });
      setOut(false);
    }, isFirst ? 2350 : 480);
    return () => clearTimeout(t);
  }, [hash]);

  const { k, s } = parse(view.hash);
  useEffect(() => {
    document.body.dataset.p = view.hash ? k || "home" : "home";
  }, [view.hash, k]);

  const done = () => {
    setLoading(false);
    document.body.classList.remove("ld");
  };

  return (
    <>
      <Header k={view.hash ? k : "x"} />
      <Wordmark />
      <div className="tg">
        <p>ARCHITECT &nbsp;&nbsp; INTERIOR &nbsp;&nbsp; PLANNER</p>
        <b>We also provide turnkey solution</b>
      </div>
      <main id="v" className={out ? "out" : ""} style={{ "--base": view.base }}>
        {view.hash && <Page key={view.hash} k={k} s={s} delay={view.delay} />}
      </main>
      <div id="fr" className={out ? "out" : ""} aria-hidden="true" />
      <div className="cp">
        <span>Copyright {C.name.join("")}® {new Date().getFullYear()}</span>
        <a href="#/legal">Legal &amp; Privacy</a>|<a href="#/">Made by Studio</a>
      </div>
      <Cursor />
      {loading && <Preloader onDone={done} />}
    </>
  );
}
