"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { useFavoritter } from "./useFavoritter";

type FavorittKnappProps = {
  slug: string;
  navn: string;
  className?: string;
};

export default function FavorittKnapp({ slug, navn, className = "" }: FavorittKnappProps) {
  const { bruker } = useAuth();
  const { erFavoritt, byttFavoritt } = useFavoritter();
  const router = useRouter();
  const aktiv = erFavoritt(slug);

  function handleClick() {
    // Må være innlogget for å lagre favoritter
    if (!bruker) {
      router.push("/logg-inn");
      return;
    }
    byttFavoritt(slug);
  }

  const tekst = !bruker
    ? "Logg inn for å lagre favoritter"
    : aktiv
      ? `Fjern ${navn} fra favoritter`
      : `Legg ${navn} til i favoritter`;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={aktiv}
      aria-label={tekst}
      title={tekst}
      className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:scale-110 hover:bg-white ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${aktiv ? "text-red-500" : "text-skog-700"}`}
        fill={aktiv ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4Z"
        />
      </svg>
    </button>
  );
}
