// Viser «… 1) a 2) b» som nummerert liste. Deler bare der tallene kommer i rekkefølge fra 1,
// slik at henvisninger som «(Sober, 2004, s. 42)» ikke tolkes som listepunkter.
export function Avsnitt({ tekst }: { tekst: string }) {
  const kutt: number[] = [];
  for (const m of tekst.matchAll(/(?:^|\s)(\d+)\) /g)) {
    if (Number(m[1]) === kutt.length + 1) kutt.push(m.index + (m[0].startsWith(" ") ? 1 : 0));
  }
  if (kutt.length < 2) return <>{tekst}</>;
  const intro = tekst.slice(0, kutt[0]).trim();
  const punkter = kutt.map((k, i) => tekst.slice(k, kutt[i + 1]).replace(/^\d+\) /, "").trim());
  return (
    <>
      {intro && <span className="block">{intro}</span>}
      <ol className="mt-1 list-decimal space-y-1 pl-5">
        {punkter.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ol>
    </>
  );
}
