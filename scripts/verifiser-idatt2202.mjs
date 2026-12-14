// Verifiserer fasitene i content/idatt2202/quiz.ts.
//  - type "c": all kode med main kompileres med gcc -Wall -Wextra -Werror -std=c17 -pthread i Docker (gcc:14, glibc),
//    og kjøres med linjebuffret stdout (stdbuf -oL, som en terminal). Fasit = faktisk stdout (eller antall linjer).
//  - "side", "sched", "adr", "banker", "regn": simulatorer her i fila regner ut fasiten.
//  - Også: alle andre kodesnutter med main må kompilere uten advarsler, og alle kapittel-slugs må finnes.
// Kjør: node scripts/verifiser-idatt2202.mjs   (krever at Docker kjører)
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { quiz, norm } = await import("../content/idatt2202/quiz.ts");
const { temaer } = await import("../content/idatt2202/temaer.ts");
const ovinger = existsSync(new URL("../content/idatt2202/ovinger.ts", import.meta.url))
  ? (await import("../content/idatt2202/ovinger.ts")).ovinger
  : [];

const feil = [];
const slugs = new Set(temaer.map((t) => t.slug));
const tall = (x) => String(Math.round(x * 100) / 100);

// ───────── simulatorer ─────────
export function sidefeil(refs, n, pol) {
  const r = refs.includes(" ") ? refs.trim().split(/\s+/) : [...refs];
  let mem = [], faults = 0, hand = 0;
  const sist = new Map(), brukt = new Map();
  r.forEach((p, i) => {
    if (mem.includes(p)) {
      sist.set(p, i);
      brukt.set(p, 1);
      return;
    }
    faults++;
    if (mem.length < n) {
      mem.push(p);
    } else {
      let v;
      if (pol === "FIFO") v = mem[0];
      else if (pol === "LRU") v = mem.reduce((a, b) => (sist.get(a) < sist.get(b) ? a : b));
      else if (pol === "MIN") {
        const neste = (q) => { const j = r.indexOf(q, i + 1); return j < 0 ? Infinity : j; };
        v = mem.reduce((a, b) => (neste(b) > neste(a) ? b : a)); // ved likhet: den som kom først i rammene
      } else if (pol === "CLOCK") {
        // Rammene i fast rekkefølge; viseren hopper over sider med bruksbit 1 (og nuller den).
        while (brukt.get(mem[hand])) { brukt.set(mem[hand], 0); hand = (hand + 1) % n; }
        v = mem[hand];
        mem[hand] = p; brukt.set(p, 1); sist.set(p, i); hand = (hand + 1) % n;
        return;
      }
      mem = mem.filter((q) => q !== v);
      mem.push(p);
    }
    sist.set(p, i);
    brukt.set(p, 1);
  });
  return faults;
}

export function planlegg({ pol, jobber, q = 1 }) {
  const J = jobber.map(([navn, ank, len, prio = 0], i) => ({ navn, ank, len, prio, rest: len, i, start: null, slutt: null }));
  let t = 0;
  const kjort = [];
  const ko = []; // RR-kø
  const ankommet = new Set();
  const nyeAnkomster = (til) => {
    for (const j of J) if (!ankommet.has(j) && j.ank <= til) { ankommet.add(j); ko.push(j); }
  };
  nyeAnkomster(0);
  while (J.some((j) => j.rest > 0)) {
    const klar = J.filter((j) => j.ank <= t && j.rest > 0);
    if (!klar.length) { t = Math.min(...J.filter((j) => j.rest > 0).map((j) => j.ank)); nyeAnkomster(t); continue; }
    let j, kjor;
    if (pol === "FIFO") { j = klar.sort((a, b) => a.ank - b.ank || a.i - b.i)[0]; kjor = j.rest; }
    else if (pol === "SJF") { j = klar.sort((a, b) => a.rest - b.rest || a.ank - b.ank || a.i - b.i)[0]; kjor = j.rest; }
    else if (pol === "PRIO") { j = klar.sort((a, b) => a.prio - b.prio || a.ank - b.ank || a.i - b.i)[0]; kjor = j.rest; }
    else if (pol === "SRTF") {
      j = klar.sort((a, b) => a.rest - b.rest || a.ank - b.ank || a.i - b.i)[0];
      const nesteAnk = Math.min(Infinity, ...J.filter((x) => x.ank > t).map((x) => x.ank));
      kjor = Math.min(j.rest, nesteAnk - t);
    } else if (pol === "RR") {
      j = ko.shift();
      kjor = Math.min(q, j.rest);
    }
    if (j.start === null) j.start = t;
    if (kjort.at(-1) !== j.navn) kjort.push(j.navn);
    t += kjor;
    j.rest -= kjor;
    if (pol === "RR") { nyeAnkomster(t); if (j.rest > 0) ko.push(j); } // nye ankomster før den avbrutte
    if (j.rest === 0) j.slutt = t;
  }
  const snitt = (f) => J.reduce((s, j) => s + f(j), 0) / J.length;
  return {
    respons: tall(snitt((j) => j.start - j.ank)),
    turnaround: tall(snitt((j) => j.slutt - j.ank)),
    vent: tall(snitt((j) => j.slutt - j.ank - j.len)),
    rekkefolge: kjort.join(" "),
    ferdig: Object.fromEntries(J.map((j) => [j.navn, String(j.slutt)])),
  };
}

export function banker({ tilgjengelig, allokert, maks }) {
  const behov = maks.map((m, i) => m.map((x, k) => x - allokert[i][k]));
  const kanFullfore = (fri, i) => behov[i].every((x, k) => x <= fri[k]);
  const forste = allokert.map((_, i) => i).filter((i) => kanFullfore(tilgjengelig, i));
  let fri = [...tilgjengelig];
  const ferdig = new Set();
  let endret = true;
  while (endret) {
    endret = false;
    for (let i = 0; i < allokert.length; i++)
      if (!ferdig.has(i) && kanFullfore(fri, i)) { fri = fri.map((x, k) => x + allokert[i][k]); ferdig.add(i); endret = true; }
  }
  return { trygg: ferdig.size === allokert.length ? "yes" : "no", forste };
}

export function oversett({ sideBytes, tabell, nivaBits, adresser, hexSiffer, ugyldig = "page fault" }) {
  const off = Math.log2(sideBytes);
  return adresser.map((a) => {
    const va = parseInt(a, 16);
    let vpn = Math.floor(va / sideBytes);
    const bits = nivaBits ?? [null];
    let node = tabell;
    let igjen = bits.reduce((s, b) => s + (b ?? 0), 0);
    for (const b of bits) {
      let i = vpn;
      if (b !== null) { igjen -= b; i = Math.floor(vpn / 2 ** igjen) % 2 ** b; }
      node = node?.[i];
      if (node === null || node === undefined) return ugyldig;
    }
    return "0x" + (node * 2 ** off + (va % sideBytes)).toString(16).toUpperCase().padStart(hexSiffer, "0");
  });
}

// ───────── selvtest mot kjente fasiter (eksamen og øvingsark) ─────────
const likt = (a, b, hva) => { if (String(a) !== String(b)) feil.push(`SELVTEST ${hva}: fikk ${a}, ventet ${b}`); };
for (const [refs, min, fifo, lru] of [["ABABCBDDDAEAEFABC", 7, 9, 9], ["ABCADBEFACD", 7, 9, 10], ["7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1", 9, 15, 12]]) {
  likt(sidefeil(refs, 3, "MIN"), min, `MIN ${refs}`);
  likt(sidefeil(refs, 3, "FIFO"), fifo, `FIFO ${refs}`);
  likt(sidefeil(refs, 3, "LRU"), lru, `LRU ${refs}`);
}
likt(sidefeil("3 2 1 0 3 2 4 3 2 1 0 4", 4, "FIFO"), 10, "Belady 4 rammer");
const rr = (q) => planlegg({ pol: "RR", q, jobber: [["1", 0, 20], ["2", 0, 1], ["3", 0, 5], ["4", 0, 2]] });
likt([rr(2).respons, rr(2).turnaround, rr(2).vent], "2.5,13,6", "2023 Q17 q=2");
likt([rr(5).respons, rr(5).turnaround, rr(5).vent], "5.5,14.5,7.5", "2023 Q17 q=5");
likt(planlegg({ pol: "FIFO", jobber: [["A", 0, 100], ["B", 0, 10], ["C", 0, 10]] }).turnaround, 110, "FIFO 100,10,10");
likt(planlegg({ pol: "SJF", jobber: [["A", 0, 100], ["B", 0, 10], ["C", 0, 10]] }).turnaround, 50, "SJF 100,10,10");
likt([planlegg({ pol: "RR", q: 1, jobber: [["A", 0, 10], ["B", 0, 10], ["C", 0, 10]] }).respons, planlegg({ pol: "RR", q: 1, jobber: [["A", 0, 10], ["B", 0, 10], ["C", 0, 10]] }).turnaround], "1,29", "RR q=1");
likt(oversett({ sideBytes: 4096, tabell: { 0: 7, 1: 2, 3: 5, 4: null, 8: 0, 12: 1 }, adresser: ["3500", "0100", "FFFF"], hexSiffer: 4 }), "0x5500,0x7100,page fault", "øvingsark adresser");
likt(
  oversett({ sideBytes: 2 ** 16, nivaBits: [8, 8], tabell: { 0: { 0: 0xfead, 1: 0xfeed, 2: 0xfeef, 3: 0xcaca }, 3: { 0: 0xbeef, 1: 0xfefe, 2: 0, 3: 0xaeff, 4: 2, 5: 0xffae } }, adresser: ["0003AB05", "03008080", "01044140"], hexSiffer: 8, ugyldig: "invalid" }),
  "0xCACAAB05,0xBEEF8080,invalid",
  "2024 Q24 to-nivå",
);
// Lærebokeksempel på Banker's (OSTEP/Silberschatz-stil): trygt, T1 eller T3 kan starte.
likt(banker({ tilgjengelig: [3, 3, 2], allokert: [[0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]], maks: [[7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]] }).trygg, "yes", "banker trygg");

// ───────── C i Docker ─────────
const dir = mkdtempSync(join(tmpdir(), "idatt2202-"));
const cfiler = [];
const leggTilC = (navn, kode) => { writeFileSync(join(dir, `${navn}.c`), kode + "\n"); cfiler.push(navn); };
for (const q of quiz) if (q.kode?.includes("main(")) leggTilC(q.id, q.kode);
for (const o of ovinger) {
  leggTilC(`ov-${o.id}`, o.losning);
  writeFileSync(join(dir, `ov-${o.id}.args`), (o.args ?? []).join(" "));
  writeFileSync(join(dir, `ov-${o.id}.in`), o.inndata ?? "");
}
// Modellsvar med C kompileres bare (de kjøres ikke: ett av dem er en fork-bombe). Navn som slutter på -k kjøres ikke.
for (const q of quiz) if (q.type === "langsvar" && q.modellkode) leggTilC(`${q.id}-k`, q.modellkode);

let cut = {};
if (cfiler.length) {
  const skript = `
for f in *.c; do
  n=\${f%.c}
  if gcc -Wall -Wextra -Werror -std=c17 -pthread -o /tmp/$n $f 2> $n.err; then
    case $n in *-k) continue;; esac
    inn=/dev/null; [ -f $n.in ] && inn=$n.in
    timeout 20 stdbuf -oL /tmp/$n $(cat $n.args 2>/dev/null) < $inn > $n.out 2>/dev/null; echo $? > $n.rc
  fi
done`;
  execFileSync("docker", ["run", "--rm", "-v", `${dir}:/src`, "-w", "/src", "gcc:14", "sh", "-c", skript], { stdio: "inherit" });
  for (const n of cfiler) {
    const err = readFileSync(join(dir, `${n}.err`), "utf8").trim();
    if (err) { feil.push(`${n}: kompilerer ikke rent:\n${err}`); continue; }
    cut[n] = existsSync(join(dir, `${n}.out`)) ? readFileSync(join(dir, `${n}.out`), "utf8") : null;
  }
}

// ───────── C practice: løsningen må gi forventet utskrift og exit-status 0 ─────────
for (const o of ovinger) {
  const n = `ov-${o.id}`;
  if (!(n in cut)) continue; // kompilerte ikke, allerede rapportert
  const rc = readFileSync(join(dir, `${n}.rc`), "utf8").trim();
  if (rc !== "0") feil.push(`${n}: exit-status ${rc}`);
  if (cut[n] !== o.forventet) feil.push(`${n}: forventet ${JSON.stringify(o.forventet)}, fikk ${JSON.stringify(cut[n])}`);
  if (!slugs.has(o.kapittel)) feil.push(`${n}: ukjent kapittel ${o.kapittel}`);
}

// ───────── sjekk hver fasit ─────────
let sjekket = 0;
for (const q of quiz) {
  if (!slugs.has(q.kapittel)) feil.push(`${q.id}: ukjent kapittel ${q.kapittel}`);
  if (q.type === "mc") {
    if (new Set(q.alternativer.map(norm)).size !== q.alternativer.length) feil.push(`${q.id}: like alternativer`);
    continue;
  }
  if (q.type !== "fasit" || !q.sjekk) continue;
  const s = q.sjekk;
  let forventet;
  if (s.type === "c") {
    const ut = cut[q.id];
    if (ut == null) { feil.push(`${q.id}: ingen output`); continue; }
    forventet = [s.tell === "linjer" ? String(ut.split("\n").filter(Boolean).length) : ut];
  } else if (s.type === "side") forventet = s.pol.map((p) => String(sidefeil(s.refs, s.rammer, p)));
  else if (s.type === "sched") {
    const r = planlegg(s);
    forventet = s.ut.map((u) => (u.startsWith("ferdig:") ? r.ferdig[u.slice(7)] : r[u]));
  } else if (s.type === "adr") forventet = oversett(s);
  else if (s.type === "regn") forventet = s.verdier.map((v) => { const x = eval(v); return typeof x === "number" ? tall(x) : String(x); });
  else if (s.type === "banker") {
    const r = banker(s);
    forventet = s.ut.map((u) => {
      if (u === "trygg") return r.trygg;
      if (r.forste.length !== 1) feil.push(`${q.id}: ${r.forste.length} tråder kan fullføre først, ikke entydig`);
      return `T${r.forste[0]}`;
    });
  }
  if (forventet.length !== q.felt.length) { feil.push(`${q.id}: ${forventet.length} beregnede verdier, ${q.felt.length} felt`); continue; }
  forventet.forEach((f, i) => {
    if (norm(q.felt[i].svar[0]) !== norm(f)) feil.push(`${q.id} felt ${i + 1}: fasit «${q.felt[i].svar[0]}», beregnet «${f.trim()}»`);
  });
  sjekket++;
}

// ───────── figurer: tabeller og tidslinjer må stemme med simulatorene ─────────
{
  const f = await import("../content/idatt2202/figurdata.ts");
  for (const pol of ["FIFO", "LRU", "MIN"]) {
    const n = f.sidetabell(f.SIDEREFS, 3, pol).filter((s) => s.feil).length;
    if (n !== sidefeil(f.SIDEREFS, 3, pol)) feil.push(`figur ${pol}: ${n} feil, simulator ${sidefeil(f.SIDEREFS, 3, pol)}`);
  }
  const sjekkGantt = (liste, jobber) => {
    for (const g of liste) {
      const pol = g.navn.startsWith("RR") ? "RR" : g.navn;
      const sim = planlegg({ pol, jobber: jobber.map(([j, len]) => [j, 0, len]), q: Number(g.navn.split("= ")[1]) || 1 });
      const s = f.snitt(g, jobber);
      if (tall(s.turnaround) !== sim.turnaround || tall(s.respons) !== sim.respons || tall(s.vent) !== sim.vent)
        feil.push(`figur ${g.navn}: ${JSON.stringify(s)} mot simulator ${JSON.stringify(sim)}`);
      if (g.segmenter.some(([, a, b], i) => b <= a || (i && g.segmenter[i - 1][2] !== a))) feil.push(`figur ${g.navn}: hull i tidslinjen`);
    }
  };
  sjekkGantt(f.ganttOving, f.JOBBER_OVING);
  sjekkGantt(f.gantt2023, f.JOBBER_2023);
}

console.log(`${quiz.length} spørsmål, ${sjekket} fasiter regnet ut, ${cfiler.length} C-programmer kompilert og kjørt (${ovinger.length} C practice).`);
if (feil.length) {
  console.error(feil.join("\n"));
  process.exit(1);
}
