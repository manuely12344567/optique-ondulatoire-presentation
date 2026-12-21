import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Keyboard,
  LayoutGrid,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  UserRound,
  X,
  BookOpen,
  Presentation,
} from "lucide-react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { team, slides, speakers, sections, type Slide } from "./deck";
import { Beam, Optics } from "./Optics";
const num = (i: number) => String(i).padStart(2, "0");
const portraits = new Map<number, Promise<string>>();
function load(i: number) {
  if (!portraits.has(i))
    portraits.set(
      i,
      (async () => {
        for (const ext of [
          "jpg",
          "jpeg",
          "png",
          "webp",
          "JPG",
          "JPEG",
          "PNG",
          "WEBP",
        ]) {
          const img = new Image();
          img.src = `./assets/portraits/${team[i].file}.${ext}`;
          try {
            await img.decode();
            return img.src;
          } catch {
            continue;
          }
        }
        return "";
      })(),
    );
  return portraits.get(i)!;
}
function Portrait({ i }: { i: number }) {
  const [url, set] = useState("");
  useEffect(() => {
    let live = true;
    load(i).then((src) => {
      if (live) set(src);
    });
    return () => {
      live = false;
    };
  }, [i]);
  return (
    <div className="portrait" title={team[i].full}>
      {url ? (
        <img src={url} alt={team[i].full} onError={() => set("")} />
      ) : (
        <UserRound aria-label={team[i].full} strokeWidth={0.8} />
      )}
    </div>
  );
}
function Logo() {
  return (
    <div className="logo">
      <svg viewBox="0 0 68 48" fill="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M2 ${24 + i * 2} C17 ${24 + i * 2},20 ${-22 + i * 8},34 24 S55 ${24 - i * 2},66 ${24 - i * 2}`}
            stroke={`hsl(${184 + i * 7} 100% 60%)`}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        ))}
      </svg>
      Onde<span>Lab</span>
    </div>
  );
}
const startIndex = () =>
  Math.max(
    0,
    Math.min(slides.length, (Number(location.hash.slice(1)) || 1) | 0) - 1,
  );
function Scene({
  slide: s,
  count,
  next,
}: {
  slide: Slide;
  count: number;
  next: () => void;
}) {
  const i = s.id ?? 0,
    m = team[i];
  switch (s.kind) {
    case "home":
      return (
        <div className="hero">
          <div className="eyebrow">Optique ondulatoire</div>
          <h1>
            Présentation du<strong>Groupe 2</strong>
          </h1>
          <p>
            <GraduationCap />
            Université de Lomé <span>·</span> École Polytechnique de Lomé
          </p>
          <button className="start" onClick={next}>
            Démarrer la présentation <ArrowRight />
          </button>
        </div>
      );
    case "member":
      return (
        <div className="member">
          <Portrait i={i} />
          <div>
            <div className="eyebrow">{m.major}</div>
            <h2>{m.name}</h2>
            <strong>{m.first}</strong>
            <small>Groupe 2　 /　 {num(i + 1)} sur 08</small>
          </div>
        </div>
      );
    case "group":
    case "end":
      return (
        <div className={"center " + s.kind}>
          <div className="lineup">
            {team.map((_, j) => (
              <Portrait key={j} i={j} />
            ))}
          </div>
          <h2>{s.title}</h2>
          {s.kind === "group" ? (
            <div className="counter" key={count}>
              {count > 0 ? count : ""}
            </div>
          ) : (
            <p>Groupe 2 — Optique ondulatoire</p>
          )}
        </div>
      );
    case "cover":
      return (
        <div className="cover">
          <div>
            <div className="eyebrow">Groupe 2 · Optique ondulatoire</div>
            <h2>
              Diffraction
              <br />
              <strong>de la lumière</strong>
            </h2>
            <p>
              De l’ouverture élémentaire aux réseaux optiques : comprendre,
              mesurer et analyser la lumière.
            </p>
            <small>
              Université de Lomé — École Polytechnique de Lomé
              <br />
              Licence fondamentale — 2026-2027
              <br />
              Enseignant : M. AMOU
            </small>
          </div>
          <Beam />
        </div>
      );
    case "plan":
      return (
        <div className="center plan">
          <h2>{s.title}</h2>
          <div className="compare">
            <div>
              <BookOpen />
              <h3>Présentation théorique</h3>
              <p>De la diffraction aux réseaux optiques</p>
            </div>
            <div>
              <Presentation />
              <h3>Résolution d’exercice</h3>
              <p>Application à l’oral, après la présentation</p>
            </div>
          </div>
        </div>
      );
    case "speakers":
      return (
        <div className="center speakers">
          <div className="lineup">
            {speakers.map((j) => (
              <Portrait key={j} i={j} />
            ))}
          </div>
          <h3>Présentation théorique</h3>
        </div>
      );
    case "relay":
      return (
        <div className={"center relay r" + i}>
          <div className="lineup">
            <Portrait i={speakers[i - 1]} />
            <Portrait i={speakers[i]} />
          </div>
          <p>Je donne maintenant la parole à</p>
          <h3>{team[speakers[i]].full}.</h3>
        </div>
      );
    case "summary":
      return (
        <div className="summary">
          <h2>{s.title}</h2>
          {[
            "La diffraction révèle la nature ondulatoire de la lumière.",
            "Huygens-Fresnel : les ondelettes interfèrent et forment la figure.",
            "La géométrie de la pupille détermine la répartition de l’intensité.",
            "La diffraction limite la résolution des instruments.",
            "Un réseau sépare des radiations de longueurs d’onde proches.",
          ].map((text, j) => (
            <p key={j}>
              <b>{num(j + 1)}</b>
              {text}
            </p>
          ))}
        </div>
      );
    default:
      return (
        <article>
          <div>
            <div className="eyebrow">{sections[s.section]}</div>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
            {s.formula && (
              <div
                className="formula"
                dangerouslySetInnerHTML={{
                  __html: katex.renderToString(s.formula, {
                    displayMode: true,
                  }),
                }}
              />
            )}
            <p className="caption">{s.caption}</p>
            <small className="by">{team[speakers[s.section - 1]].full}</small>
          </div>
          <figure>
            <Optics kind={s.kind} />
          </figure>
        </article>
      );
  }
}
export default function App() {
  const [index, setIndex] = useState(startIndex),
    [pause, setPause] = useState(false),
    [dialog, show] = useState(""),
    [full, setFull] = useState(false),
    [count, setCount] = useState(0),
    [fallback, setFallback] = useState(false);
  const slide = slides[index],
    stop = pause || !!dialog,
    elapsed = useRef(0),
    modal = useRef<HTMLDialogElement>(null);
  function go(n: number) {
    if (n < 0 || n >= slides.length) return;
    show("");
    setPause(false);
    if (n === index) return;
    elapsed.current = 0;
    setCount(0);
    setIndex(n);
    history.replaceState(null, "", "#" + (n + 1));
  }
  async function screen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setFallback(true);
      setTimeout(() => setFallback(false), 5000);
    }
  }
  useEffect(() => {
    const fullscreen = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", fullscreen);
    return () => document.removeEventListener("fullscreenchange", fullscreen);
  }, []);
  useEffect(() => {
    if (dialog) {
      modal.current?.showModal();
      modal.current
        ?.querySelector(".active")
        ?.scrollIntoView({ block: "center" });
    } else modal.current?.close();
  }, [dialog]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (dialog || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (!e.repeat) setPause((p) => !p);
        return;
      }
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "Home") go(0);
      if (e.key === "End") go(slides.length - 1);
      if (e.key === "s") show("Sommaire");
      if (e.key === "f") screen();
    };
    const hash = () => go(startIndex());
    window.addEventListener("hashchange", hash);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("hashchange", hash);
    };
  }, [index, dialog]);
  useEffect(() => {
    if (stop || !slide.seconds) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      elapsed.current += (now - last) / 1000;
      last = now;
      const left = slide.seconds! - elapsed.current;
      if (left <= 0) {
        clearInterval(timer);
        go(index + 1);
      } else if (slide.kind === "group" && left <= 3) setCount(Math.ceil(left));
    }, 20);
    return () => clearInterval(timer);
  }, [index, stop]);
  const last = index === slides.length - 1;
  return (
    <main className={(stop ? "paused " : "") + slide.kind + "-page"}>
      <div className="ambient" />
      <header>
        <Logo />
        <div className="headinfo">
          Chapitre II <span>•</span> Diffraction de la lumière
        </div>
        <nav>
          <button onClick={() => show("Sommaire")} aria-label="Sommaire">
            <LayoutGrid />
            <span>Sommaire</span>
          </button>
          <button
            title={full ? "Quitter le plein écran" : "Plein écran"}
            onClick={screen}
          >
            {full ? <Minimize /> : <Maximize />}
          </button>
        </nav>
      </header>
      <section key={index}>
        <Scene slide={slide} count={count} next={() => go(index + 1)} />
      </section>
      {fallback && (
        <div role="status">
          Plein écran indisponible dans ce cadre. Ouvrez la présentation dans un
          onglet et utilisez F11.
        </div>
      )}
      <footer>
        <div className="track">
          <div style={{ width: ((index + 1) / slides.length) * 100 + "%" }} />
        </div>
        <button
          className="number"
          onClick={() => show("Sommaire")}
          title="Aller à une diapositive"
        >
          <b>{num(index + 1)}</b> <span>/</span> {num(slides.length)}
        </button>
        <nav>
          <button
            title="Précédent"
            disabled={!index}
            onClick={() => go(index - 1)}
          >
            <ChevronLeft />
          </button>
          <button
            title={pause ? "Reprendre" : "Pause"}
            onClick={() => setPause(!pause)}
          >
            {pause ? (
              <Play fill="currentColor" />
            ) : (
              <Pause fill="currentColor" />
            )}
          </button>
          <button
            className="forward"
            title={last ? "Recommencer" : "Suivant"}
            onClick={() => go(last ? 0 : index + 1)}
          >
            {last ? <RotateCcw /> : <ChevronRight />}
          </button>
        </nav>
        <button
          className="keys"
          aria-label="Raccourcis"
          onClick={() => show("Raccourcis")}
        >
          <Keyboard />
          <span>Raccourcis</span>
        </button>
      </footer>
      <dialog
        ref={modal}
        onCancel={() => show("")}
        onClick={(e) => {
          if (e.target === modal.current) show("");
        }}
      >
        <div>
          <div className="dialoghead">
            {dialog}
            <button title="Fermer" onClick={() => show("")}>
              <X />
            </button>
          </div>
          {dialog === "Sommaire"
            ? slides.map((s, j) => (
                <div key={j}>
                  {slides[j - 1]?.section !== s.section && (
                    <h4>{sections[s.section]}</h4>
                  )}
                  <button
                    className={index === j ? "active" : ""}
                    onClick={() => go(j)}
                  >
                    <b>{num(j + 1)}</b>
                    {s.title}
                  </button>
                </div>
              ))
            : [
                ["←  →", "Précédent / suivant"],
                ["Espace", "Pause / reprise des animations"],
                ["S", "Sommaire"],
                ["F", "Plein écran"],
                ["Échap", "Fermer / quitter le plein écran"],
                ["Début / Fin", "Première / dernière vue"],
              ].map(([k, t]) => (
                <p key={k}>
                  <b>{k}</b>
                  {t}
                </p>
              ))}
        </div>
      </dialog>
    </main>
  );
}
