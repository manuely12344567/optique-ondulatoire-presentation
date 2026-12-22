import { useLayoutEffect, useRef, useState } from "react";
const list = (n: number) => Array.from({ length: n }, (_, i) => i);
const { sin, cos, PI, abs, sqrt } = Math;
const sinc = (x: number) => (abs(x) < 1e-8 ? 1 : sin(PI * x) / (PI * x));
const multi = (x: number, n: number) =>
  abs(sin(PI * x)) < 1e-8 ? 1 : (sin(PI * n * x) / (n * sin(PI * x))) ** 2;
// Radial coordinate in first-dark-ring units. Series of 2 J1(z)/z then asymptotic expansion.
function airy(r: number) {
  const z = 3.831706 * abs(r),
    w = z - (3 * PI) / 4;
  if (z > 15)
    return (
      ((2 *
        sqrt(2 / (PI * z)) *
        (cos(w) * (1 + 15 / (128 * z * z)) - (3 * sin(w)) / (8 * z))) /
        z) **
      2
    );
  let s = 1,
    t = 1;
  for (let i = 1; i < 32; i++) {
    t *= (-z * z) / (4 * i * (i + 1));
    s += t;
  }
  return s * s;
}
const table = list(6001).map((i) => airy(i / 200));
function Pattern({
  mode,
  size = 1,
  offset = 0,
}: {
  mode: string;
  size?: number;
  offset?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!,
      ctx = c.getContext("2d")!,
      { width: w, height: h } = c,
      img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const a = x - w / 2,
          b = y - h / 2,
          spot = (dx: number) =>
            table[
              Math.min(
                6000,
                Math.round((sqrt((a + dx) ** 2 + b * b) * size * 200) / 64),
              )
            ];
        const v =
          mode === "rect"
            ? (sinc((a * size) / 80) * sinc(b / 37)) ** 2
            : mode === "line"
              ? sinc((a * size) / 90) ** 2
              : spot(offset) + (offset ? spot(-offset) : 0);
        const j = (y * w + x) * 4,
          l = Math.min(1, v ** 0.35);
        img.data.set([225 * l * l, 255 * l, Math.min(255, 370 * l), 255], j);
      }
    ctx.putImageData(img, 0, 0);
  }, [mode, size, offset]);
  return (
    <canvas
      ref={ref}
      width={560}
      height={mode === "line" ? 42 : 300}
      aria-label="Intensité simulée, contraste rehaussé"
    />
  );
}
const cyan = "#087f9f";
function curve(f: (x: number) => number, color = cyan, dash = false) {
  return (
    <polyline
      points={list(2281)
        .map((i) => `${20 + i / 6},${150 - 135 * f(i / 2280)}`)
        .join(" ")}
      fill="none"
      stroke={color}
      strokeWidth={dash ? 1.6 : 2.3}
      strokeDasharray={dash ? "5 4" : undefined}
    />
  );
}
function Plot({
  n = 1,
  scale = 1,
  bare = false,
}: {
  n?: number;
  scale?: number;
  bare?: boolean;
}) {
  const env = (x: number) => sinc((x - 0.5) * 6 * scale) ** 2;
  return (
    <svg viewBox="0 0 420 185">
      <path d="M20 12V150H404 M210 10V150" className="axis" />
      <text x="25" y="22">
        I / Imax
      </text>
      {n > 1 && !bare && curve(env, "#5674a8", true)}
      {curve((x) => (bare ? multi(x, n) : env(x) * multi((x - 0.5) * 24, n)))}
      <text x="20" y="174">
        {bare ? "0" : "−3"}
      </text>
      <text x="210" y="174" textAnchor="middle">
        {bare ? "p sin θ / λ" : "0"}
      </text>
      <text x="400" y="174" textAnchor="end">
        {bare ? "1" : "+3"}
      </text>
      {!bare && (
        <text x="288" y="174">
          2a₀ u / λ
        </text>
      )}
    </svg>
  );
}
function Pair({
  distance,
  spectral = false,
  label,
}: {
  distance: number;
  spectral?: boolean;
  label: string;
}) {
  const f = (x: number, d: number) =>
    0.49 * (spectral ? sinc((x - 0.5) * 6 + d) ** 2 : airy((x - 0.5) * 6 + d));
  return (
    <div>
      <small>{label}</small>
      <svg viewBox="0 0 420 160">
        <path d="M20 12V150H404" className="axis" />
        {curve((x) => f(x, distance / 2), cyan, true)}
        {curve((x) => f(x, -distance / 2), "#7355b5", true)}
        {curve((x) => f(x, distance / 2) + f(x, -distance / 2), "#183553")}
      </svg>
    </div>
  );
}
export function Beam({
  waves = false,
  gap = 46,
}: {
  waves?: boolean;
  gap?: number;
}) {
  return (
    <svg viewBox="0 0 480 340" className="beam">
      <defs>
        <linearGradient id="light" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#006cff" stopOpacity=".05" />
          <stop offset=".5" stopColor="#3ffaff" stopOpacity=".8" />
          <stop offset="1" stopColor="#006cff" stopOpacity=".05" />
        </linearGradient>
        <clipPath id="right">
          <rect x="161" y="34" width="300" height="272" />
        </clipPath>
      </defs>
      <path className="axis" d="M0 170H470" />
      <g className="incident">
        <rect
          x="0"
          y="90"
          width="160"
          height="160"
          fill="#00dcff"
          opacity=".12"
        />
        {list(8).map((i) => (
          <path key={i} d={`M${i * 20} 90v160`} className="front" />
        ))}
      </g>
      <path
        d={`M160 35V${170 - gap / 2} M160 ${170 + gap / 2}V305`}
        stroke="#8fb8d5"
        strokeWidth="8"
      />
      <g clipPath="url(#right)">
        <g className="out">
          {waves ? (
            list(5).map((j) => (
              <g key={j}>
                <circle
                  cx="163"
                  cy={170 + ((j - 2) * gap) / 5}
                  r="4"
                  fill="#176bb1"
                  className="shine"
                />
                {list(14).map((i) => (
                  <circle
                    key={i}
                    cx="163"
                    cy={170 + ((j - 2) * gap) / 5}
                    r={20 * (i + 1)}
                    className="wave"
                    style={{ animationDelay: `-${(i + 1) / 2}s` }}
                  />
                ))}
              </g>
            ))
          ) : (
            <>
              <path
                d={`M160 ${170 - gap / 2}L450 ${170 - 3800 / gap}V${170 + 3800 / gap}L160 ${170 + gap / 2}Z`}
                fill="url(#light)"
              />
              {list(31).map((i) => (
                <path
                  key={i}
                  d={`M160 170L450 ${170 + ((i - 15) * 250) / gap}`}
                  stroke={cyan}
                  opacity={0.65 / (1 + abs(i - 15))}
                />
              ))}
              {list(280).map((i) => (
                <rect
                  key={i}
                  x="450"
                  width="10"
                  y={30 + i}
                  height="1.1"
                  fill={cyan}
                  opacity={abs(sinc(((i - 140) * gap) / 3800)) ** 0.65}
                />
              ))}
            </>
          )}
        </g>
      </g>
      <text x="8" y="70">
        Onde incidente
      </text>
      <text x="160" y="330" textAnchor="middle">
        Ouverture
      </text>
      <text x="448" y="22" textAnchor="end">
        {waves ? "Ondelettes" : "Écran"}
      </text>
    </svg>
  );
}
function Setup({ kind, value }: { kind: string; value: number }) {
  const orders = ["orders", "directions"].includes(kind),
    lens = kind === "lens",
    near = kind === "near",
    end = near ? 200 : 405;
  return (
    <svg viewBox="0 0 440 320">
      <path className="axis" d="M0 160H440" />
      <path d="M0 160H125" stroke={cyan} strokeWidth="5" className="shine" />
      <path d="M100 153l12 7-12 7" stroke="#31516e" fill="none" />
      {orders ? (
        <>
          {list(15).map((i) => (
            <rect
              key={i}
              x="120"
              y={50 + i * 15}
              width="10"
              height="9"
              fill="#89bcd9"
            />
          ))}
          {list(11).map((i) => {
            const m = i - 5,
              s = (m * value) / 1600;
            if (abs(s) >= 1) return null;
            const length = Math.min(285, 121 / abs(s)),
              x = 125 + length * sqrt(1 - s * s),
              y = 160 - length * 0.8 * s;
            return (
              <g key={m}>
                <path
                  d={`M125 160L${x} ${160 - length * s}`}
                  stroke={cyan}
                  strokeWidth="2"
                  className="shine draw"
                />
                <text x={125 + length * 0.8 * sqrt(1 - s * s)} y={y - 6}>
                  m={m}
                </text>
              </g>
            );
          })}
          <path
            d="M200 160 A75 75 0 0 0 194.3 131.4"
            fill="none"
            stroke="#31516e"
            opacity={kind === "orders" ? 1 : 0}
          />
          {kind === "orders" && (
            <text x="205" y="150">
              θd
            </text>
          )}
          <text x="5" y="311">
            Incidence normale · réseau en transmission
          </text>
        </>
      ) : (
        <>
          <path d="M125 30V145M125 175V285" stroke="#71869e" strokeWidth="9" />
          <path d={`M${end} 25V290`} stroke="#9aadc1" strokeWidth="4" />
          {lens ? (
            <>
              <ellipse
                cx="245"
                cy="160"
                rx="15"
                ry="125"
                fill="#45eaff35"
                stroke={cyan}
              />
              {[-1, 0, 1].map((i) => (
                <g key={i}>
                  {[-12, 0, 12].map((j) => (
                    <path
                      key={j}
                      className="draw"
                      d={`M125 ${160 + j}L245 ${160 + j + i * 60}L405 ${160 + i * 80}`}
                      stroke={i === 0 ? "#31516e" : cyan}
                      fill="none"
                    />
                  ))}
                </g>
              ))}
              <text x="180" y="314">
                Lentille
              </text>
              <text x="325" y="314">
                Plan focal
              </text>
            </>
          ) : (
            <path
              d={`M125 145L${end} ${near ? 110 : 35}V${near ? 210 : 285}L125 175Z`}
              fill="#30dcff55"
              stroke={cyan}
            />
          )}
          <text x="8" y="136">
            Onde plane
          </text>
          {!lens && (
            <text x={end - 48} y="314">
              Écran
            </text>
          )}
        </>
      )}
    </svg>
  );
}
function Mask({ kind, size }: { kind: string; size: number }) {
  const rect = kind === "rectangle" || kind === "product",
    round = kind === "airy" || kind === "radius",
    two = kind === "double";
  return (
    <svg viewBox="0 0 390 135" className="mask">
      <rect
        x="95"
        y="6"
        width="200"
        height="120"
        rx="5"
        fill="#102942"
        stroke="#487296"
      />
      {round ? (
        <circle cx="195" cy="66" r={30 * size} fill={cyan} />
      ) : two ? (
        <path stroke={cyan} strokeWidth="7" d="M165 22v90M225 22v90" />
      ) : (
        <rect
          x={195 - (rect ? 22 : 6) * size}
          y="20"
          width={(rect ? 44 : 12) * size}
          height="92"
          fill={cyan}
        />
      )}
      <text x="305" y="71">
        {round ? "2R" : rect ? "↕ 2b" : kind === "mask" ? "t = 0" : "2a"}
      </text>
      <text x="78" y="71" textAnchor="end">
        {two ? "↔ p" : round ? "" : kind === "mask" ? "t = 1 →" : "↔ 2a"}
      </text>
    </svg>
  );
}
function Motif({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 420 310">
      {(kind === "types"
        ? ["Phase", "Amplitude"]
        : kind === "digital"
          ? ["Mélangé", "Numérique binaire"]
          : ["Motifs périodiques"]
      ).map((text, j) => (
        <g key={text} transform={`translate(0 ${j * 150})`}>
          <text x="20" y="30">
            {text}
          </text>
          {list(360).map((i) => {
            const f = (1 + cos((i * PI) / 36)) / 2,
              phase = text === "Phase" || text === "Mélangé";
            return (
              <rect
                key={i}
                x={20 + i}
                y={phase ? 80 - f * 35 : 55}
                height={phase ? 50 + f * 35 : 75}
                width="1.2"
                fill={cyan}
                opacity={
                  text === "Phase"
                    ? 0.6
                    : kind === "period" || text === "Numérique binaire"
                      ? Number(f > 0.5)
                      : 0.08 + 0.9 * f
                }
              />
            );
          })}
        </g>
      ))}
      {kind === "period" ? (
        <>
          <path d="M92 145v30m72 0v-30M92 160H164" stroke="#31516e" />
          <text x="110" y="202">
            p
          </text>
          <text x="25" y="260">
            5 périodes sur la largeur représentée
          </text>
        </>
      ) : (
        <text x="20" y="305">
          Hauteur : retard · clarté : amplitude
        </text>
      )}
    </svg>
  );
}
export function Optics({ kind: k }: { kind: string }) {
  const [v, set] = useState(
      k === "resolution"
        ? 500
        : k === "directions"
          ? 550
          : k === "minima"
            ? 5
            : 100,
    ),
    s = v / 100;
  const slider = (
    label: string,
    min = 50,
    max = 150,
    step = 5,
    unit = " %",
  ) => (
    <label>
      {label}{" "}
      <b>
        {v}
        {unit}
      </b>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={v}
        onChange={(e) => set(+e.target.value)}
      />
    </label>
  );
  switch (k) {
    case "beam":
    case "waves":
    case "angle":
      return (
        <>
          <Beam waves={k === "waves"} gap={k === "angle" ? 46 * s : 60} />
          {k === "angle" && slider("Dimension relative d")}
        </>
      );
    case "mask":
      return (
        <>
          <Mask kind={k} size={5} />
          <small>Zone cyan : champ transmis · zone sombre : opaque</small>
        </>
      );
    case "regimes":
      return (
        <div className="compare">
          {["near", "far"].map((k, i) => (
            <div key={k}>
              <b>{i ? "Fraunhofer" : "Fresnel"}</b>
              <Setup kind={k} value={v} />
              <small>{i ? "Champ lointain" : "Champ proche"}</small>
            </div>
          ))}
        </div>
      );
    case "lens":
    case "orders":
    case "directions":
      return (
        <>
          <Setup kind={k} value={k === "orders" ? 610 : v} />
          {k === "directions" &&
            slider("Longueur d’onde λ", 410, 780, 10, " nm")}
        </>
      );
    case "period":
    case "types":
    case "digital":
      return <Motif kind={k} />;
    case "quality":
      return (
        <div className="compare">
          {[1.6, 0.63].map((a) => (
            <div key={a}>
              <Pattern mode="spot" size={a} offset={36} />
              <small>{a > 1 ? "Grande pupille" : "Petite pupille"}</small>
            </div>
          ))}
        </div>
      );
    case "rayleigh":
    case "spectral":
      return (
        <>
          <div className="pairs">
            {[1.75, 1, 0.54].map((d, i) => (
              <Pair
                key={i}
                spectral={k === "spectral"}
                distance={d}
                label={["Résolues", "Juste résolues", "Non résolues"][i]}
              />
            ))}
          </div>
          <small>Intensité relative ↑ · position sur l’écran →</small>
        </>
      );
    case "resolution":
      return (
        <>
          <Pair
            distance={v / 500}
            spectral
            label={`Δλ minimal ≈ ${(500 / v).toFixed(2)} nm`}
          />
          <small>Intensité relative ↑ · position en largeurs de pic →</small>
          {slider("Motifs éclairés N", 200, 1000, 10, "")}
        </>
      );
    case "many":
      return (
        <>
          <div className="many">
            {[2, 3, 6, 20].map((n) => (
              <div key={n}>
                <b>N = {n}</b>
                <Plot n={n} />
              </div>
            ))}
          </div>
          <small>Abscisse : 2a₀ u / λ · a₀ : demi-largeur de référence</small>
        </>
      );
    case "minima":
      return (
        <>
          <Plot n={v} bare />
          <small>
            {v - 1} minima · {v - 2} maxima secondaires · p : pas, θ : angle, λ
            : longueur d’onde
          </small>
          {slider("Fentes N", 2, 20, 1, "")}
        </>
      );
    case "single":
    case "slit":
    case "double":
    case "interference": {
      const two = k === "double" || k === "interference";
      return (
        <>
          {["slit", "double"].includes(k) ? (
            <Mask kind={k} size={s} />
          ) : (
            !two && <Pattern mode="line" size={s} />
          )}
          <Plot n={two ? 2 : 1} scale={s} />
          <small>
            {two ? "Pointillés : enveloppe · " : ""}a₀ : demi-largeur initiale ·
            u = sin θ
          </small>
          {k !== "double" && slider("Largeur relative 2a")}
        </>
      );
    }
    default: {
      const rect = k === "rectangle" || k === "product";
      return (
        <>
          <Mask kind={k} size={s} />
          <Pattern mode={rect ? "rect" : "spot"} size={s} />
          <small>Plan focal · contraste rehaussé</small>
          {slider(rect ? "Largeur relative 2a" : "Diamètre relatif 2R")}
        </>
      );
    }
  }
}
