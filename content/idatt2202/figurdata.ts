// Data til figurene i app/idatt2202/tema/[slug]/diagrammer.tsx.
// scripts/verifiser-idatt2202.mjs sjekker tabellene og tidslinjene mot simulatorene sine.

export type Steg = { side: string; rammer: (string | null)[]; feil: boolean; ut?: string };

/** Sideutskifting steg for steg. En side som kastes ut, erstattes i samme ramme (slik tabellene tegnes på eksamen). */
export function sidetabell(refs: string, n: number, pol: "FIFO" | "LRU" | "MIN"): Steg[] {
  const r = [...refs];
  const rammer: (string | null)[] = Array(n).fill(null);
  const lastet = new Map<string, number>();
  const sist = new Map<string, number>();
  return r.map((side, i) => {
    sist.set(side, i);
    if (rammer.includes(side)) return { side, rammer: [...rammer], feil: false };
    let plass = rammer.indexOf(null);
    let ut: string | undefined;
    if (plass < 0) {
      const neste = (p: string) => {
        const j = r.indexOf(p, i + 1);
        return j < 0 ? Infinity : j;
      };
      const tall = (p: string) =>
        pol === "FIFO" ? -lastet.get(p)! : pol === "LRU" ? -sist.get(p)! : neste(p);
      // Høyest tall kastes; ved likhet den første rammen.
      plass = rammer.reduce((best, p, k) => (tall(p!) > tall(rammer[best]!) ? k : best), 0);
      ut = rammer[plass]!;
    }
    rammer[plass] = side;
    lastet.set(side, i);
    return { side, rammer: [...rammer], feil: true, ut };
  });
}

/** Sideutskiftingen som vises i figuren: eksamen 2025 Q25, 3 rammer. */
export const SIDEREFS = "ABCADBEFACD";

/** [jobb, start, slutt]. Alle jobber ankommer t = 0. */
export type Gantt = { navn: string; segmenter: [string, number, number][] };

/** Planleggingsøving 1: A = 100, B = 10, C = 10. */
export const JOBBER_OVING: [string, number][] = [["A", 100], ["B", 10], ["C", 10]];
export const ganttOving: Gantt[] = [
  { navn: "FIFO", segmenter: [["A", 0, 100], ["B", 100, 110], ["C", 110, 120]] },
  { navn: "SJF", segmenter: [["B", 0, 10], ["C", 10, 20], ["A", 20, 120]] },
  { navn: "RR, q = 10", segmenter: [["A", 0, 10], ["B", 10, 20], ["C", 20, 30], ["A", 30, 120]] },
];

/** Eksamen 2023 Q17: A = 20, B = 1, C = 5, D = 2, round robin. */
export const JOBBER_2023: [string, number][] = [["A", 20], ["B", 1], ["C", 5], ["D", 2]];
export const gantt2023: Gantt[] = [
  {
    navn: "RR, q = 2",
    segmenter: [["A", 0, 2], ["B", 2, 3], ["C", 3, 5], ["D", 5, 7], ["A", 7, 9], ["C", 9, 11], ["A", 11, 13], ["C", 13, 14], ["A", 14, 28]],
  },
  { navn: "RR, q = 5", segmenter: [["A", 0, 5], ["B", 5, 6], ["C", 6, 11], ["D", 11, 13], ["A", 13, 28]] },
];

/** Gjennomsnitt av turnaround (= ferdigtid, alle ankommer 0), første kjøring og ventetid. */
export function snitt(g: Gantt, jobber: [string, number][]) {
  const slutt = (j: string) => Math.max(...g.segmenter.filter((s) => s[0] === j).map((s) => s[2]));
  const start = (j: string) => Math.min(...g.segmenter.filter((s) => s[0] === j).map((s) => s[1]));
  const avg = (f: (j: [string, number]) => number) => Math.round((jobber.reduce((s, j) => s + f(j), 0) / jobber.length) * 100) / 100;
  return {
    turnaround: avg(([j]) => slutt(j)),
    respons: avg(([j]) => start(j)),
    vent: avg(([j, len]) => slutt(j) - len),
  };
}
