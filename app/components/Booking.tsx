"use client";

import Link from "next/link";
import { useState } from "react";
import { finnHytte, hytter } from "../data/hytter";
import { useAuth } from "./AuthProvider";
import BestillingSkjema from "./BestillingSkjema";
import { useBestilling } from "./BestillingProvider";
import Handlekurv from "./Handlekurv";

export default function Booking({ startSlug }: { startSlug: string }) {
  const { bruker } = useAuth();
  const { leggTil } = useBestilling();

  const [slug, setSlug] = useState(startSlug);
  const [startdato, setStartdato] = useState("");
  const [netter, setNetter] = useState(2);
  const [personer, setPersoner] = useState(2);
  const [melding, setMelding] = useState("");

  if (!bruker) {
    return (
      <div className="kort mt-8 p-8 text-center">
        <p className="text-tekst-dempet">Du må være logget inn for å bestille hytte.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/logg-inn" className="knapp">
            Logg inn
          </Link>
          <Link href="/registrer" className="knapp-sekundar">
            Registrer deg
          </Link>
        </div>
      </div>
    );
  }

  // Slug-en kommer fra nedtrekkslista, så hytta finnes alltid.
  const hytte = finnHytte(slug) ?? hytter[0];
  const pris = hytte.prisPerNatt * netter * personer;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    leggTil({ slug, startdato, netter, personer });
    setMelding(`${hytte.navn} ble lagt i handlekurven.`);
  }

  return (
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
      <div>
        <BestillingSkjema
          slug={slug}
          startdato={startdato}
          netter={netter}
          personer={personer}
          maksPersoner={hytte.sengeplasser}
          pris={pris}
          onSlugChange={setSlug}
          onStartdatoChange={setStartdato}
          onNetterChange={setNetter}
          onPersonerChange={setPersoner}
          onSubmit={handleSubmit}
        />
        {melding && (
          <p role="status" className="mt-4 rounded-lg bg-skog-50 px-4 py-3 text-sm text-skog-800">
            {melding}
          </p>
        )}
      </div>
      <Handlekurv />
    </div>
  );
}
