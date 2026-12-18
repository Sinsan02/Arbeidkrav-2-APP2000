"use client";

import { useHytter } from "../lib/useHytter";
import HytteKort from "./HytteKort";

type Props = {
  antall?: number; // vis bare de første N (forsiden), ellers alle
  className?: string;
};

// Klientkomponent: hyttene hentes fra API-et med useEffect når lista vises.
export default function HytteListe({ antall, className = "mt-8" }: Props) {
  const { hytter, laster, feil } = useHytter();

  if (laster) {
    return <p className={`${className} text-tekst-dempet`}>Laster hytter …</p>;
  }

  if (feil) {
    return (
      <p role="alert" className={`${className} rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700`}>
        {feil}
      </p>
    );
  }

  return (
    <div className={`${className} grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
      {hytter.slice(0, antall).map((hytte) => (
        <HytteKort key={hytte.slug} hytte={hytte} />
      ))}
    </div>
  );
}
