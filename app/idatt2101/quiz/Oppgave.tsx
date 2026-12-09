import { grafer, type Graf, type QuizSporsmal } from "@/content/idatt2101/quiz";

const R = 15; // noderadius

// Tegner en graf som SVG. Kanter begge veier (D ⇄ E) bøyes ut hver sin vei, så begge pilene synes.
function Grafbilde({ g }: { g: Graf }) {
  const har = new Set(g.kanter.map(([a, b]) => `${a}>${b}`));
  return (
    <svg viewBox="0 0 420 240" className="w-full max-w-md" role="img" aria-label="Grafen tegnet">
      {g.kanter.map(([a, b, w]) => {
        const [x1, y1] = g.pos[a];
        const [x2, y2] = g.pos[b];
        const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
        const [ux, uy] = [dx / len, dy / len];
        const bue = g.rettet && har.has(`${b}>${a}`) ? 14 : 0; // til høyre i fartsretningen
        const [nx, ny] = [-uy * bue, ux * bue];
        const [sx, sy] = [x1 + ux * R + nx * 0.5, y1 + uy * R + ny * 0.5];
        const [ex, ey] = [x2 - ux * (R + 2) + nx * 0.5, y2 - uy * (R + 2) + ny * 0.5];
        const [cx, cy] = [(x1 + x2) / 2 + nx, (y1 + y2) / 2 + ny];
        // Pilspiss langs retningen fra kontrollpunktet til enden.
        const [px, py] = [ex - cx, ey - cy];
        const pl = Math.hypot(px, py);
        const [vx, vy] = [px / pl, py / pl];
        const spiss = `${ex},${ey} ${ex - vx * 9 - vy * 4.5},${ey - vy * 9 + vx * 4.5} ${ex - vx * 9 + vy * 4.5},${ey - vy * 9 - vx * 4.5}`;
        const [lx, ly] = [(x1 + x2) / 2 + nx * 1.1, (y1 + y2) / 2 + ny * 1.1];
        return (
          <g key={`${a}${b}`} className="stroke-zinc-500 dark:stroke-zinc-400">
            <path d={`M${sx},${sy} Q${cx},${cy} ${ex},${ey}`} fill="none" strokeWidth={1.5} />
            {g.rettet && <polygon points={spiss} className="fill-zinc-500 dark:fill-zinc-400" strokeWidth={0} />}
            {w !== undefined && (
              <text
                x={lx}
                y={ly}
                dy="0.35em"
                textAnchor="middle"
                fontSize={13}
                strokeWidth={5}
                paintOrder="stroke"
                className="fill-zinc-900 stroke-white font-medium dark:fill-zinc-100 dark:stroke-zinc-950"
              >
                {w < 0 ? `−${-w}` : w}
              </text>
            )}
          </g>
        );
      })}
      {Object.entries(g.pos).map(([n, [x, y]]) => (
        <g key={n}>
          <circle cx={x} cy={y} r={R} strokeWidth={1.5} className="fill-white stroke-zinc-900 dark:fill-zinc-900 dark:stroke-zinc-100" />
          <text x={x} y={y} dy="0.35em" textAnchor="middle" fontSize={14} className="fill-zinc-900 font-semibold dark:fill-zinc-100">
            {n}
          </text>
        </g>
      ))}
    </svg>
  );
}

// Kode, tabell og graf som hører til et spørsmål.
export default function Oppgave({ q }: { q: QuizSporsmal }) {
  const g = q.graf && grafer[q.graf];
  return (
    <>
      {q.kode && (
        <pre className="overflow-x-auto rounded-xl bg-zinc-100 p-4 text-sm leading-relaxed dark:bg-zinc-900">
          <code>{q.kode}</code>
        </pre>
      )}
      {q.tabell && (
        <div className="overflow-x-auto">
          <table className="border-collapse font-mono text-sm tabular-nums">
            <tbody>
              <tr className="text-xs text-zinc-500">
                {q.tabell.map((_, i) => (
                  <td key={i} className="px-2 pb-1 text-center">{i}</td>
                ))}
              </tr>
              <tr>
                {q.tabell.map((v, i) => (
                  <td key={i} className="min-w-9 border border-zinc-300 px-2 py-1.5 text-center dark:border-zinc-700">{v}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
      {g && (
        <figure className="space-y-2 rounded-xl border border-zinc-200 p-3 dark:border-zinc-800">
          <Grafbilde g={g} />
          <figcaption className="text-sm text-zinc-600 dark:text-zinc-400">
            {g.rettet ? "Rettet" : "Urettet"} graf.{" "}
            <span className="font-mono text-xs">
              {g.kanter.map(([a, b, w]) => `${a}${g.rettet ? "→" : "–"}${b}${w === undefined ? "" : ` ${w}`}`).join(", ")}
            </span>
          </figcaption>
        </figure>
      )}
    </>
  );
}
