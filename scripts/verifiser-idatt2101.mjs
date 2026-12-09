// Kjører algoritmene slik de står i IDATT2101-forelesningene og sjekker fasiten i quiz.ts.
// 1) Selvtest: implementasjonene må gi samme svar som eksemplene i forelesningene og løsningsforslagene.
// 2) For hvert spørsmål med en beregnet fasit: alternativer[0] skal være lik beregningen, og ingen feilsvar.
// 3) Alle spørsmål: ingen like alternativer.
// Kjør: node scripts/verifiser-idatt2101.mjs        (--vis skriver ut beregnede fasiter)
import assert from "node:assert/strict";

const { quiz, grafer } = await import("../content/idatt2101/quiz.ts");
const vis = process.argv.includes("--vis");

const fmt = (a) => `[${a.join(", ")}]`;
const bytt = (t, i, j) => ([t[i], t[j]] = [t[j], t[i]]);

// ───────────── Sortering ─────────────
function median3sort(t, v, h) {
  const m = Math.floor((v + h) / 2);
  if (t[v] > t[m]) bytt(t, v, m);
  if (t[m] > t[h]) {
    bytt(t, m, h);
    if (t[v] > t[m]) bytt(t, v, m);
  }
  return m;
}
function splitt(t, v, h) {
  let iv, ih;
  const m = median3sort(t, v, h);
  const dv = t[m];
  bytt(t, m, h - 1);
  for (iv = v, ih = h - 1; ; ) {
    while (t[++iv] < dv);
    while (t[--ih] > dv);
    if (iv >= ih) break;
    bytt(t, iv, ih);
  }
  bytt(t, iv, h - 1);
  return iv;
}
function quicksort(t, v = 0, h = t.length - 1, logg = []) {
  if (h - v > 2) {
    const d = splitt(t, v, h);
    logg.push({ d, t: [...t] });
    quicksort(t, v, d - 1, logg);
    quicksort(t, d + 1, h, logg);
  } else median3sort(t, v, h);
  return logg;
}
function innsetting(t, runder = Infinity) {
  for (let j = 1; j < t.length && j <= runder; ++j) {
    const b = t[j];
    let i = j - 1;
    while (i >= 0 && t[i] > b) t[i + 1] = t[i--];
    t[i + 1] = b;
  }
  return t;
}
function boble(t, runder = Infinity) {
  let r = 0;
  for (let i = t.length - 1; i > 0 && r < runder; --i, ++r)
    for (let j = 0; j < i; ++j) if (t[j] > t[j + 1]) bytt(t, j, j + 1);
  return t;
}
function telletabell(inn, k) {
  const ht = new Array(k + 1).fill(0);
  for (const x of inn) ++ht[x];
  for (let i = 1; i <= k; ++i) ht[i] += ht[i - 1];
  return ht;
}
function radixRunde(t, siffer) {
  const s = (x) => Math.floor(x / 10 ** siffer) % 10;
  return [...t].sort((a, b) => s(a) - s(b)); // Array.sort er stabil
}

// ───────────── Heap ─────────────
const maks = (a, b) => a > b;
const minst = (a, b) => a < b;
function fiks(node, len, i, før = maks) {
  let m = 2 * i + 1;
  if (m < len) {
    const h = m + 1;
    if (h < len && før(node[h], node[m])) m = h;
    if (før(node[m], node[i])) {
      bytt(node, i, m);
      fiks(node, len, m, før);
    }
  }
}
function lagHeap(node, før = maks) {
  let i = node.length >> 1;
  while (i-- > 0) fiks(node, node.length, i, før);
  return node;
}
function settInn(node, x, før = maks) {
  node.push(x);
  let i = node.length - 1;
  while (i > 0 && før(node[i], node[(i - 1) >> 1])) {
    bytt(node, i, (i - 1) >> 1);
    i = (i - 1) >> 1;
  }
  return node;
}
const byggVedInnsetting = (xs, før) => xs.reduce((h, x) => settInn(h, x, før), []);
function hentMaks(node, før = maks) {
  const h = [...node];
  const ut = h[0];
  h[0] = h.at(-1);
  h.pop();
  fiks(h, h.length, 0, før);
  return { ut, heap: h };
}
// Heapsort som i forelesningen: lag_heap, så flyttes rota bakerst og heapen krymper.
function heapsort(t, runder = Infinity) {
  lagHeap(t);
  for (let len = t.length, r = 0; len > 1 && r < runder; ++r) {
    bytt(t, 0, --len);
    fiks(t, len, 0);
  }
  return t;
}

// ───────────── Trær ─────────────
function bst(xs) {
  let rot = null;
  for (const x of xs) {
    const n = { x, v: null, h: null };
    if (!rot) rot = n;
    else
      for (let p = rot; ; ) {
        const side = x < p.x ? "v" : "h";
        if (!p[side]) {
          p[side] = n;
          break;
        }
        p = p[side];
      }
  }
  return rot;
}
const pre = (n) => (n ? [n.x, ...pre(n.v), ...pre(n.h)] : []);
const post = (n) => (n ? [...post(n.v), ...post(n.h), n.x] : []);
const hoyde = (n) => (n ? 1 + Math.max(hoyde(n.v), hoyde(n.h)) : -1);
function slett(n, x) {
  if (!n) return null;
  if (x < n.x) n.v = slett(n.v, x);
  else if (x > n.x) n.h = slett(n.h, x);
  else {
    if (!n.v) return n.h;
    if (!n.h) return n.v;
    let m = n.h;
    while (m.v) m = m.v;
    n.x = m.x;
    n.h = slett(n.h, m.x);
  }
  return n;
}

// ───────────── Hash ─────────────
function lineær(nøkler, m) {
  const t = new Array(m).fill(null);
  for (const k of nøkler) {
    let p = k % m;
    while (t[p] !== null) p = (p + 1) % m;
    t[p] = k;
  }
  return t;
}
function dobbel(nøkler, m, h1, h2) {
  const t = new Array(m).fill(null);
  const plass = {};
  for (const k of nøkler) {
    let p = h1(k);
    let forsøk = 1;
    while (t[p] !== null) {
      p = (p + h2(k)) % m;
      forsøk++;
    }
    t[p] = k;
    plass[k] = { p, forsøk };
  }
  return { t, plass };
}

// ───────────── Grafer ─────────────
// Kanter som [fra, til, vekt?]. Naboer behandles i alfabetisk rekkefølge.
function naboer(kanter, urettet = false) {
  const g = new Map();
  const leggTil = (a, b, w) => {
    if (!g.has(a)) g.set(a, []);
    if (!g.has(b)) g.set(b, []);
    g.get(a).push([b, w]);
  };
  for (const [a, b, w] of kanter) {
    leggTil(a, b, w);
    if (urettet) leggTil(b, a, w);
  }
  for (const l of g.values()) l.sort((x, y) => (x[0] < y[0] ? -1 : 1));
  return g;
}
const noder = (g) => [...g.keys()].sort();
function bfs(kanter, s) {
  const g = naboer(kanter);
  const dist = { [s]: 0 };
  const rekkefølge = [];
  for (const q = [s]; q.length; ) {
    const x = q.shift();
    rekkefølge.push(x);
    for (const [y] of g.get(x)) if (!(y in dist)) {
      dist[y] = dist[x] + 1;
      q.push(y);
    }
  }
  return { rekkefølge, dist };
}
// Forelesningens topologiske sortering: DFS fra noder i alfabetisk rekkefølge, ferdig node lenkes inn først.
function topologisk(kanter) {
  const g = naboer(kanter);
  const besøkt = new Set();
  const liste = [];
  const dfs = (x) => {
    besøkt.add(x);
    for (const [y] of g.get(x)) if (!besøkt.has(y)) dfs(y);
    liste.unshift(x);
  };
  for (const x of noder(g)) if (!besøkt.has(x)) dfs(x);
  return liste;
}
function harSyklus(kanter) {
  const g = naboer(kanter);
  const farge = {};
  const dfs = (x) => {
    farge[x] = 1;
    for (const [y] of g.get(x)) if (farge[y] === 1 || (!farge[y] && dfs(y))) return true;
    farge[x] = 2;
    return false;
  };
  return noder(g).some((x) => !farge[x] && dfs(x));
}
function scc(kanter) {
  const rekkefølge = topologisk(kanter); // sist ferdig først
  const omvendt = naboer(kanter.map(([a, b]) => [b, a]));
  const besøkt = new Set();
  const dfs = (x, k) => {
    besøkt.add(x);
    k.push(x);
    for (const [y] of omvendt.get(x)) if (!besøkt.has(y)) dfs(y, k);
  };
  const ut = [];
  for (const x of rekkefølge)
    if (!besøkt.has(x)) {
      const k = [];
      dfs(x, k);
      ut.push(k.sort().join(""));
    }
  return ut.sort();
}
function dijkstra(kanter, s) {
  const g = naboer(kanter);
  const dist = Object.fromEntries(noder(g).map((x) => [x, Infinity]));
  const forg = {};
  dist[s] = 0;
  const ferdig = new Set();
  const ut = [];
  const oppdateringer = {};
  for (;;) {
    const kø = noder(g).filter((x) => !ferdig.has(x) && dist[x] < Infinity);
    if (!kø.length) break;
    const x = kø.reduce((a, b) => (dist[b] < dist[a] ? b : a));
    ferdig.add(x);
    ut.push(x);
    for (const [y, w] of g.get(x))
      if (!ferdig.has(y) && dist[x] + w < dist[y]) {
        dist[y] = dist[x] + w;
        forg[y] = x;
        oppdateringer[y] = (oppdateringer[y] ?? 0) + 1;
      }
  }
  const vei = (x) => (x === s ? s : forg[x] ? vei(forg[x]) + x : null);
  return { ut, dist, vei, oppdateringer };
}
function bellmanFord(kanter, s) {
  const g = naboer(kanter);
  const dist = Object.fromEntries(noder(g).map((x) => [x, Infinity]));
  dist[s] = 0;
  for (let i = 1; i < g.size; ++i) for (const [a, b, w] of kanter) if (dist[a] + w < dist[b]) dist[b] = dist[a] + w;
  const negativSyklus = kanter.some(([a, b, w]) => dist[a] + w < dist[b]);
  return { dist, negativSyklus };
}
function kruskal(kanter) {
  const forelder = {};
  const finn = (x) => (forelder[x] === undefined || forelder[x] === x ? x : (forelder[x] = finn(forelder[x])));
  const valgt = [];
  for (const [a, b, w] of [...kanter].sort((x, y) => x[2] - y[2]))
    if (finn(a) !== finn(b)) {
      forelder[finn(a)] = finn(b);
      valgt.push([a, b, w]);
    }
  return { valgt, sum: valgt.reduce((s, k) => s + k[2], 0) };
}
function prim(kanter, s) {
  const g = naboer(kanter, true);
  const i = new Set([s]);
  const rekkefølge = [s];
  const valgt = [];
  while (i.size < g.size) {
    let best = null;
    for (const x of i) for (const [y, w] of g.get(x)) if (!i.has(y) && (!best || w < best[2])) best = [x, y, w];
    if (!best) break;
    i.add(best[1]);
    rekkefølge.push(best[1]);
    valgt.push(best);
  }
  return { rekkefølge, valgt, sum: valgt.reduce((s, k) => s + k[2], 0), spenner: i.size === g.size };
}
function edmondsKarp(kanter, K, S) {
  const rest = {};
  const nb = {};
  const r = (a, b) => rest[a + ">" + b] ?? 0;
  for (const [a, b, c] of kanter) {
    rest[a + ">" + b] = r(a, b) + c;
    (nb[a] ??= new Set()).add(b);
    (nb[b] ??= new Set()).add(a);
  }
  const veier = [];
  let total = 0;
  for (;;) {
    const forg = { [K]: null };
    for (const q = [K]; q.length && !(S in forg); ) {
      const x = q.shift();
      for (const y of [...nb[x]].sort()) if (!(y in forg) && r(x, y) > 0) {
        forg[y] = x;
        q.push(y);
      }
    }
    if (!(S in forg)) break;
    const vei = [S];
    while (forg[vei[0]] !== null) vei.unshift(forg[vei[0]]);
    let f = Infinity;
    for (let i = 0; i + 1 < vei.length; ++i) f = Math.min(f, r(vei[i], vei[i + 1]));
    for (let i = 0; i + 1 < vei.length; ++i) {
      rest[vei[i] + ">" + vei[i + 1]] -= f;
      rest[vei[i + 1] + ">" + vei[i]] = r(vei[i + 1], vei[i]) + f;
    }
    veier.push([vei.join(""), f]);
    total += f;
  }
  return { veier, total };
}

// ───────────── Komprimering, tekst og bits ─────────────
function bwt(ord, sluttSist = true) {
  const s = ord + "$";
  const rot = [...s].map((_, i) => s.slice(i) + s.slice(0, i));
  const nøkkel = (c) => (c === "$" ? (sluttSist ? "￿" : "\u0000") : c);
  rot.sort((a, b) => {
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return nøkkel(a[i]) < nøkkel(b[i]) ? -1 : 1;
    return 0;
  });
  return rot.map((r) => r.at(-1)).join("");
}
function mtf(inn, alfabet) {
  const t = [...alfabet];
  return [...inn]
    .map((c) => {
      const i = t.indexOf(c);
      t.splice(i, 1);
      t.unshift(c);
      return i;
    })
    .join("");
}
// Totalt antall bits i Huffmankoding er entydig selv om treet ikke er det.
function huffmanBits(tekst) {
  const frek = {};
  for (const c of tekst) frek[c] = (frek[c] ?? 0) + 1;
  const kø = Object.values(frek);
  let bits = 0;
  while (kø.length > 1) {
    kø.sort((a, b) => a - b);
    const sum = kø.shift() + kø.shift();
    bits += sum;
    kø.push(sum);
  }
  return bits;
}
function huffmanLengder(tekst) {
  const frek = {};
  for (const c of tekst) frek[c] = (frek[c] ?? 0) + 1;
  let kø = Object.entries(frek).map(([c, f]) => ({ f, tegn: [c] }));
  const lengde = Object.fromEntries(Object.keys(frek).map((c) => [c, 0]));
  while (kø.length > 1) {
    kø.sort((a, b) => a.f - b.f);
    const [a, b] = kø.splice(0, 2);
    for (const c of [...a.tegn, ...b.tegn]) lengde[c]++;
    kø.push({ f: a.f + b.f, tegn: [...a.tegn, ...b.tegn] });
  }
  return lengde;
}
// LZ med referanser [tilbake,lengde]: pakker ut, så fasiten kan sjekkes mot originalteksten.
const lzUt = (kode) => kode.split(/(\[\d+,\d+\])/).reduce((ut, del) => {
  const m = del.match(/^\[(\d+),(\d+)\]$/);
  if (!m) return ut + del;
  const start = ut.length - Number(m[1]);
  return ut + ut.slice(start, start + Number(m[2]));
}, "");
const naiveForsøk = (tekst, ord) => tekst.length - ord.length + 1;
const sup = (x) => String(x).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
const sub = (x) => String(x).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
const potens = (k) => (k === 1 ? "n" : `n${sup(k)}`);
function master(a, b, k) {
  const bk = b ** k;
  if (bk === a) return k === 0 ? "Θ(log n)" : `Θ(${potens(k)} log n)`;
  if (bk > a) return k === 0 ? "Θ(1)" : `Θ(${potens(k)})`;
  const e = Math.log(a) / Math.log(b);
  return Math.abs(e - Math.round(e)) < 1e-9 ? `Θ(${potens(Math.round(e))})` : `Θ(n^(log${sub(b)} ${a}))`;
}

// ───────────── 1) Selvtest mot forelesninger og løsningsforslag ─────────────
{
  // Heap-forelesningen: heapsort på [5, 7, 3, 1, 8, 4]
  const t = [5, 7, 3, 1, 8, 4];
  assert.deepEqual(lagHeap([...t]), [8, 7, 4, 1, 5, 3]);
  assert.deepEqual(heapsort([...t], 1), [7, 5, 4, 1, 3, 8]);
  assert.deepEqual(heapsort([...t], 2), [5, 3, 4, 1, 7, 8]);
  assert.deepEqual(heapsort([...t], 3), [4, 3, 1, 5, 7, 8]);
  assert.deepEqual(heapsort([...t]), [1, 3, 4, 5, 7, 8]);
  // Lag heap-animasjonen: [1, 3, 7, 2, 9, 8, 6]
  assert.deepEqual(lagHeap([1, 3, 7, 2, 9, 8, 6]), [9, 3, 8, 2, 1, 7, 6]);
  // 2025H 2a: minheap ved innsetting av 5, 3, 2, 6, 1, 4
  assert.deepEqual(byggVedInnsetting([5, 3, 2, 6, 1, 4], minst), [1, 2, 3, 6, 5, 4]);
  // Hash-forelesningen: lineær probing, m = 7
  assert.deepEqual(lineær([15, 9, 5, 27, 16, 1, 3], 7), [3, 15, 9, 16, 1, 5, 27]);
  // Diverse-forelesningen: BWT og move-to-front
  assert.equal(bwt("refererer").replace("$", "Ω"), "rfrreΩeeer");
  assert.equal(mtf("caaaaacbbbbbabababab", "abcd"), "21000012000021111111");
  assert.equal(mtf("caaaaacbbbbbbbaaaabb", "abcd"), "21000012000000200010");
  // 2025H 3a: «ratata»
  assert.equal(bwt("ratata", true), "rtt$aaa");
  assert.equal(bwt("ratata", false), "attr$aa");
  // 2019H 5a: «auauau», løsningsforslaget godtar begge plasseringene av sluttegnet
  assert.equal(bwt("auauau", true), "$uuaaau");
  assert.equal(bwt("auauau", false), "uuu$aaa");
  // 2015H 4b: «fort, [6,4]ere[9,7]st»
  assert.equal(lzUt("fort, [6,4]ere[9,7]st"), "fort, fortere, fortest");
  // 2014H 5c: 147 bits med Huffman på 44 tegn
  assert.equal(huffmanBits("dette er en helt annen tekst enn den forrige"), 147);
  // Teknikker: «spennende_pennevenner» gir 53 bit. Cheatsheet: «settekasse» gir 22 bit.
  assert.equal(huffmanBits("spennende_pennevenner"), 53);
  assert.equal(huffmanBits("settekasse"), 22);
  // Bits-forelesningen
  assert.equal(210 & 124, 80);
  assert.equal(210 | 124, 254);
  assert.equal(210 ^ 124, 174);
  assert.equal(154 >> 3, 19);
  // Mestermetoden: eksempler fra løsningsforslag og cheatsheet
  assert.equal(master(2, 4, 1), "Θ(n)"); // 2025H 1c
  assert.equal(master(1, 2, 0), "Θ(log n)"); // binærsøk / eldre prog_d
  assert.equal(master(2, 2, 1), "Θ(n log n)"); // flettesortering
  assert.equal(master(2, 2, 0), "Θ(n)"); // finnHøyde
  assert.equal(master(4, 4, 1), "Θ(n log n)"); // 2013H 1b
  assert.equal(master(4, 2, 2), "Θ(n² log n)"); // 2013H 1d
  assert.equal(master(2, 2, 1), "Θ(n log n)"); // 2014H 1c
  assert.equal(master(1, 2, 1), "Θ(n)"); // 2015H 1h quickselect
  assert.equal(master(1, 2, 2), "Θ(n²)"); // 2019H 6c
  assert.equal(master(4, 2, 0), "Θ(n²)"); // 2019H 6d
  // Quicksort må faktisk sortere
  for (let r = 0; r < 500; r++) {
    const a = Array.from({ length: 1 + (r % 40) }, () => Math.floor(Math.random() * 20));
    const b = [...a];
    quicksort(b);
    assert.deepEqual(b, [...a].sort((x, y) => x - y));
  }
}

// ───────────── 2) Fasiter som beregnes ─────────────
// Input hentes fra spørsmålet selv (q.tabell, grafer[q.graf]), så fasit og visning ikke kan skli fra hverandre.
// Der input bare står i teksten, sjekker krev() at teksten inneholder den.
const K = (q) => grafer[q.graf].kanter;
const T = (q) => [...q.tabell];
const krev = (q, ...biter) => {
  for (const b of biter) if (!(q.sporsmal + (q.kode ?? "")).includes(b)) throw new Error(`${q.id}: teksten mangler «${b}»`);
};
function ryggsekk(varer, V) {
  const T = Array.from({ length: V + 1 }, () => new Array(varer.length + 1).fill(0));
  for (let j = 1; j <= V; j++)
    for (let i = 1; i <= varer.length; i++) {
      const [v, p] = varer[i - 1];
      T[j][i] = v > j ? T[j][i - 1] : Math.max(T[j][i - 1], p + T[j - v][i - 1]);
    }
  return T[V][varer.length];
}

export const fasit = {
  // quicksort
  "qs-median3": (q) => { const t = T(q); median3sort(t, 0, t.length - 1); return fmt(t); },
  "qs-pivot": (q) => { const t = T(q); return String(t[median3sort(t, 0, t.length - 1)]); },
  "qs-splitt-tabell": (q) => { const t = T(q); splitt(t, 0, t.length - 1); return fmt(t); },
  "qs-splitt-pos": (q) => String(splitt(T(q), 0, q.tabell.length - 1)),
  // enkle sorteringer
  "sort-innsetting": (q) => (krev(q, "tre runder"), fmt(innsetting(T(q), 3))),
  "sort-boble": (q) => (krev(q, "første runde"), fmt(boble(T(q), 1))),
  // telle/radix
  "telle-tabell": (q) => (krev(q, "k = 5"), fmt(telletabell(T(q), 5))),
  "radix-runde1": (q) => fmt(radixRunde(T(q), 0)),
  // heap
  "heap-lag": (q) => fmt(lagHeap(T(q))),
  "heap-min-innsett": (q) => fmt(byggVedInnsetting(T(q), minst)),
  "heap-max-innsett": (q) => fmt(byggVedInnsetting(T(q), maks)),
  "heap-max-2018": (q) => fmt(byggVedInnsetting(T(q), maks)),
  "heap-min-2019": (q) => fmt(byggVedInnsetting(T(q), minst)),
  "heap-hent": (q) => fmt(hentMaks(T(q)).heap),
  "heap-sort2": (q) => (krev(q, "to runder"), fmt(heapsort(T(q), 2))),
  "heap-indeks": (q) => (krev(q, "indeks 5"), `Barn ${2 * 5 + 1} og ${2 * 5 + 2}, forelder ${(5 - 1) >> 1}`),
  // trær
  "bst-preorden": (q) => pre(bst(T(q))).join(" "),
  "bst-postorden": (q) => post(bst(T(q))).join(" "),
  "bst-post-2019": (q) => post(bst(T(q))).join(" "),
  "bst-hoyde": (q) => String(hoyde(bst(T(q)))),
  "bst-slett": (q) => (krev(q, "Slett 3"), pre(slett(bst(T(q)), 3)).join(" ")),
  // lister
  "liste-sirk": (q) => (krev(q, "lengde 8", "slutt = 7"), String((7 + 1) % 8)),
  // hash
  "hash-lineær": (q) => (krev(q, "m = 7"), fmt(lineær(T(q), 7).map((x) => x ?? "–"))),
  "hash-dobbel": (q) => (krev(q, "m = 11", "k mod 10 + 1"), String(dobbel(T(q), 11, (k) => k % 11, (k) => (k % 10) + 1).plass[26].p)),
  "hash-alfa": (q) => (krev(q, "0,5", "0,9"), `Øker fra ${1 / (1 - 0.5)} til ${Math.round(1 / (1 - 0.9))}`),
  // grafer
  "graf-bfs": (q) => bfs(K(q), "A").rekkefølge.join(", "),
  "graf-topo": (q) => topologisk(K(q)).join(", "),
  "graf-scc-antall": (q) => String(scc(K(q)).length),
  "graf-scc": (q) => scc(K(q)).join(", "),
  "graf-scc-dag": (q) => (krev(q, "7 noder"), String(scc(K(q)).length)),
  "graf-syklus": (q) => (harSyklus(K(q)) ? "Nei, A → B → C → A er en løkke" : "Ja"),
  // korteste vei
  "dij-rekkefolge": (q) => dijkstra(K(q), "a").ut.join(", "),
  "dij-fjerde": (q) => dijkstra(K(q), "a").ut[3],
  "dij-f": (q) => { const d = dijkstra(K(q), "a"); return `${d.dist.f} via ${d.vei("f").split("").join("–")}`; },
  "bf-vs-dij": (q) => `Bellman-Ford ${bellmanFord(K(q), "a").dist.d}, Dijkstra ${dijkstra(K(q), "a").dist.d}`,
  // spenntre
  "mst-kruskal": (q) => kruskal(K(q)).valgt.map(([a, b, w]) => `${a}${b} ${w}`).join(", "),
  "mst-sum": (q) => String(kruskal(K(q)).sum),
  "mst-prim": (q) => prim(K(q), "A").rekkefølge.join(", "),
  // flyt
  "flyt-maks": (q) => String(edmondsKarp(K(q), "K", "S").total),
  "flyt-forste": (q) => { const v = edmondsKarp(K(q), "K", "S").veier[0]; return `${v[0].split("").join("–")}, ${v[1]}`; },
  "flyt-antall": (q) => String(edmondsKarp(K(q), "K", "S").veier.length),
  "flyt-rest": (q) => (krev(q, "kapasitet 7", "flyt 5"), `${7 - 5} og ${5}`),
  // A*/ALT
  "alt-est": (q) => (krev(q, "= 120", "= 45"), String(120 - 45)),
  "alt-maks": (q) => (krev(q, "40, −10 og 65"), String(Math.max(0, 40, -10, 65))),
  // teknikker
  "dp-ryggsekk": (q) => (krev(q, "5 kg", "A (2 kg, 3 kr)", "B (3 kg, 4 kr)", "C (4 kg, 5 kr)", "D (5 kg, 6 kr)"),
    String(ryggsekk([[2, 3], [3, 4], [4, 5], [5, 6]], 5))),
  // komprimering
  "bwt-mamma": (q) => (krev(q, "«mamma»", "før"), bwt("mamma", false)),
  "bwt-auauau": (q) => (krev(q, "«auauau»", "etter"), bwt("auauau", true)),
  "lz-fort": (q) => { krev(q, "«fort, fortere, fortest»"); const r = q.alternativer[0]; return lzUt(r) === "fort, fortere, fortest" ? r : "feil"; },
  "rek-2013d": (q) => (krev(q, "d(n / 2, tab, m - 8)", "j < n"), master(4, 2, 2)),
  "rek-2019d": (q) => (krev(q, "2 * x / 3 - 1"), master(4, 2, 0)),
  "rek-2019c": (q) => (krev(q, "oppg_c(n / 2, tab, x / 3)", "k = n"), master(1, 2, 2)),
  "huff-bits": (q) => (krev(q, "«abrakadabra»"), String(huffmanBits("abrakadabra"))),
  "huff-a": (q) => (krev(q, "«abrakadabra»"), String(huffmanLengder("abrakadabra").a)),
  "mtf": (q) => (krev(q, "«bbaaac»", "a, b, c"), mtf("bbaaac", "abc")),
  // tekstsøk
  "naiv-forsok": (q) => (krev(q, "«dab»", "«abrakadabra»"), String(naiveForsøk("abrakadabra", "dab"))),
  // bits
  "bits-and": (q) => (krev(q, "180 & 60"), String(180 & 60)),
  "bits-mod": (q) => (krev(q, "1000 & 15"), String(1000 & 15)),
  "bits-skift": (q) => (krev(q, "200 >> 2"), String(200 >> 2)),
  "bits-forelder": (q) => (krev(q, "indeks 12"), String((12 - 1) >> 1)),
  // mestermetoden
  "master-a": (q) => (krev(q, "3T(n/2) + cn"), master(3, 2, 1)),
  "master-b": (q) => (krev(q, "4T(n/2) + cn²"), master(4, 2, 2)),
  "master-c": (q) => (krev(q, "2T(n/2) + cn²"), master(2, 2, 2)),
  "master-d": (q) => (krev(q, "8T(n/2) + cn²"), master(8, 2, 2)),
  "rek-g": (q) => (krev(q, "g(n / 3, t) + g(n / 3, t) + g(n / 3, t)"), master(3, 3, 1)),
  "rek-p": (q) => (krev(q, "2 * p(n / 2)"), master(1, 2, 0)),
};

// ───────────── 3) Kontroller quiz.ts ─────────────
const feil = [];
const ider = new Set(quiz.map((q) => q.id));
for (const id of Object.keys(fasit)) if (!ider.has(id)) feil.push(`fasit for ukjent spørsmål: ${id}`);

let sjekket = 0;
for (const q of quiz) {
  const normalisert = q.alternativer.map((a) => a.trim().toLowerCase());
  if (new Set(normalisert).size !== normalisert.length) feil.push(`${q.id}: to like alternativer`);
  if (q.type === "tracing" && !(q.id in fasit)) feil.push(`${q.id}: tracing-spørsmål uten beregnet fasit`);
  if (!(q.id in fasit)) continue;
  const svar = fasit[q.id](q);
  if (vis) console.log(`${q.id.padEnd(20)} ${svar}`);
  sjekket++;
  if (q.alternativer[0] !== svar) feil.push(`${q.id}: fasit «${q.alternativer[0]}», beregnet «${svar}»`);
  for (const a of q.alternativer.slice(1)) if (a === svar) feil.push(`${q.id}: feilsvaret «${a}» er også riktig`);
  if (q.id === "lz-fort") for (const a of q.alternativer.slice(1)) if (lzUt(a) === "fort, fortere, fortest") feil.push(`${q.id}: feilsvaret «${a}» pakkes også ut riktig`);
}

console.log(`Selvtest OK. ${sjekket} av ${quiz.length} spørsmål har beregnet fasit som stemmer.`);
if (feil.length) {
  console.error(feil.join("\n"));
  process.exit(1);
}
