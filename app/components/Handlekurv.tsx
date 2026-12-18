"use client";

import { useState } from "react";
import { useBestilling } from "./BestillingProvider";

// Formatert for hånd, siden Date tolker "2026-10-25" som UTC.
function norskDato(iso: string) {
  const [aar, maaned, dag] = iso.split("-");
  return `${dag}.${maaned}.${aar}`;
}

export default function Handlekurv() {
  const { reservasjoner, totalpris, fjern, tomKurv, fullfor } = useBestilling();
  const [sender, setSender] = useState(false);
  const [feil, setFeil] = useState("");
  const [kvittering, setKvittering] = useState<number | null>(null);

  // En hendelse (klikk), ikke en effekt: bestillingen lagres fordi brukeren ba om det.
  async function handleFullfor() {
    setSender(true); // knappen er av mens kallet pågår, så dobbeltklikk gir ikke to bestillinger
    setFeil("");
    try {
      setKvittering(await fullfor());
    } catch (e) {
      setFeil(e instanceof Error ? e.message : "Noe gikk galt.");
    } finally {
      setSender(false);
    }
  }

  if (reservasjoner.length === 0) {
    return (
      <div className="kort p-6">
        <h2 className="undertittel">Handlekurv</h2>
        {kvittering !== null && (
          <p role="status" className="mt-3 rounded-lg bg-skog-50 px-4 py-3 text-sm text-skog-800">
            Takk! Bestilling nr. {kvittering} er lagret.
          </p>
        )}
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

      {feil && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {feil}
        </p>
      )}

      <button
        type="button"
        onClick={handleFullfor}
        disabled={sender}
        className="knapp mt-4 w-full justify-center disabled:opacity-60"
      >
        {sender ? "Sender bestilling …" : "Fullfør bestilling"}
      </button>
    </div>
  );
}
