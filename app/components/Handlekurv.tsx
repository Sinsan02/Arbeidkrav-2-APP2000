"use client";

import { useBestilling } from "./BestillingProvider";

// Formatert for hånd, siden Date tolker "2026-10-25" som UTC.
function norskDato(iso: string) {
  const [aar, maaned, dag] = iso.split("-");
  return `${dag}.${maaned}.${aar}`;
}

export default function Handlekurv() {
  const { reservasjoner, totalpris, fjern, tomKurv } = useBestilling();

  if (reservasjoner.length === 0) {
    return (
      <div className="kort p-6">
        <h2 className="undertittel">Handlekurv</h2>
        <p className="mt-2 text-tekst-dempet">
          Handlekurven er tom. Velg en hytte og antall netter for å komme i gang.
        </p>
      </div>
    );
  }

  return (
    <div className="kort p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="undertittel">Handlekurv ({reservasjoner.length})</h2>
        <button type="button" onClick={tomKurv} className="lenke text-sm">
          Tøm kurven
        </button>
      </div>

      <ul className="mt-4 divide-y divide-skog-100">
        {reservasjoner.map((reservasjon) => (
          <li key={reservasjon.id} className="flex items-start justify-between gap-4 py-4">
            <div>
              <p className="font-semibold text-skog-900">{reservasjon.navn}</p>
              <p className="text-sm text-tekst-dempet">
                Fra {norskDato(reservasjon.startdato)} ·{" "}
                {reservasjon.netter} {reservasjon.netter === 1 ? "natt" : "netter"} ·{" "}
                {reservasjon.personer} {reservasjon.personer === 1 ? "person" : "personer"}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="font-semibold text-skog-900">
                {reservasjon.pris.toLocaleString("nb-NO")} kr
              </span>
              <button
                type="button"
                onClick={() => fjern(reservasjon.id)}
                aria-label={`Fjern ${reservasjon.navn} fra handlekurven`}
                className="rounded-full px-2 py-1 text-tekst-dempet transition hover:bg-skog-50 hover:text-skog-700"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-skog-100 pt-4">
        <span className="font-semibold text-skog-900">Totalt</span>
        <span className="text-xl font-bold text-skog-900">
          {totalpris.toLocaleString("nb-NO")} kr
        </span>
      </div>
    </div>
  );
}
