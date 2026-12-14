// C-kode med enkel syntaksfarging. Regex-basert (ingen avhengighet): kommentarer, strenger, tegn, #include-linjer,
// nøkkelord og tall. Holder for korte eksamenssnippets.
// ponytail: regex-tokenizer, bytt til shiki hvis vi trenger flere språk eller perfekt C-parsing.
const MONSTER =
  /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t]*#[^\n]*)|\b(auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|int|long|register|return|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|while|size_t|ssize_t|pid_t|pthread_t|pthread_mutex_t|pthread_cond_t|sem_t|FILE|NULL)\b|\b(0x[0-9a-fA-F]+|\d+)\b/gm;

const FARGER = [
  "text-zinc-500 italic dark:text-zinc-400", // kommentar
  "text-emerald-700 dark:text-emerald-400", // streng
  "text-fuchsia-700 dark:text-fuchsia-400", // preprosessor
  "text-sky-700 dark:text-sky-400", // nøkkelord og typer
  "text-amber-700 dark:text-amber-400", // tall
];

export function farg(kode: string) {
  const deler: React.ReactNode[] = [];
  let sist = 0;
  for (const m of kode.matchAll(MONSTER)) {
    if (m.index > sist) deler.push(kode.slice(sist, m.index));
    const gruppe = m.slice(1).findIndex((g) => g !== undefined);
    deler.push(
      <span key={m.index} className={FARGER[gruppe]}>
        {m[0]}
      </span>,
    );
    sist = m.index + m[0].length;
  }
  deler.push(kode.slice(sist));
  return deler;
}

export default function Kode({ kode }: { kode: string }) {
  return (
    <pre className="overflow-x-auto rounded-xl bg-zinc-100 p-4 text-sm leading-relaxed dark:bg-zinc-900">
      <code>{farg(kode)}</code>
    </pre>
  );
}
