"use client";

import Link from "next/link";
import { useHytter } from "../lib/useHytter";
import { useAuth } from "./AuthProvider";
import HytteKort from "./HytteKort";
import { useFavoritter } from "./useFavoritter";

export default function FavorittListe() {
  const { bruker } = useAuth();
  const { favoritter } = useFavoritter();
  const { hytter, laster, feil } = useHytter();

  if (!bruker) {
    return (
      <div className="kort mt-8 p-8 text-center">
        <p className="text-tekst-dempet">Du må være logget inn for å se favorittene dine.</p>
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

  if (laster) {
    return <p className="mt-8 text-tekst-dempet">Laster favoritter …</p>;
  }

  if (feil) {
    return (
      <p role="alert" className="mt-8 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
        {feil}
      </p>
    );
  }

  const mineHytter = hytter.filter((hytte) => favoritter.includes(hytte.slug));

  if (mineHytter.length === 0) {
    return (
      <div className="kort mt-8 p-8 text-center">
        <p className="text-tekst-dempet">
          Du har ingen favoritter ennå. Trykk på hjertet på en hytte for å lagre den.
        </p>
        <Link href="/hytter" className="knapp mt-6">
          Se alle hytter
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {mineHytter.map((hytte) => (
        <HytteKort key={hytte.slug} hytte={hytte} />
      ))}
    </div>
  );
}
