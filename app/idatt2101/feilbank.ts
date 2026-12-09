// Alle quizspørsmål du har bommet på, med antall riktige på rad. Fjernes etter RIKTIG_PA_RAD riktige på rad.
const KEY = "freo:idatt2101:feil";
const EVENT = "freo-idatt2101-feilbank";
export const RIKTIG_PA_RAD = 3;

export type Feilbank = Record<string, number>;

export function lesFeilRaw(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function parseFeil(raw: string | null): Feilbank {
  try {
    const v = raw ? JSON.parse(raw) : {};
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}

function skriv(bank: Feilbank) {
  try {
    localStorage.setItem(KEY, JSON.stringify(bank));
    window.dispatchEvent(new Event(EVENT));
  } catch {}
}

export function oppdaterFeil(id: string, riktig: boolean) {
  const bank = parseFeil(lesFeilRaw());
  if (!riktig) bank[id] = 0;
  else if (id in bank) {
    bank[id] += 1;
    if (bank[id] >= RIKTIG_PA_RAD) delete bank[id];
  } else return;
  skriv(bank);
}

export function fjernFeil(id: string) {
  const bank = parseFeil(lesFeilRaw());
  delete bank[id];
  skriv(bank);
}

export function tomFeil() {
  skriv({});
}

export function abonnerFeil(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}
