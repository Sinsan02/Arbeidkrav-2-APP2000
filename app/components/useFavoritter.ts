"use client";

import { useSyncExternalStore } from "react";
import { useAuth } from "./AuthProvider";

// Favoritter lagres i nettleseren, per bruker: { "epost": ["slug", ...] }
const FAVORITTER_NOKKEL = "turapp-favoritter";
const ENDRING_EVENT = "turapp-favoritter-endret";

type AlleFavoritter = Record<string, string[]>;

function hentAlle(): AlleFavoritter {
  try {
    return JSON.parse(localStorage.getItem(FAVORITTER_NOKKEL) ?? "{}");
  } catch {
    return {};
  }
}

function abonner(callback: () => void) {
  window.addEventListener(ENDRING_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(ENDRING_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useFavoritter() {
  const { bruker } = useAuth();
  // Rå streng som snapshot, så React kan sammenligne den direkte.
  const raa = useSyncExternalStore(
    abonner,
    () => localStorage.getItem(FAVORITTER_NOKKEL),
    () => null,
  );

  const favoritter: string[] =
    bruker && raa ? (hentAlle()[bruker.epost] ?? []) : [];

  function erFavoritt(slug: string) {
    return favoritter.includes(slug);
  }

  function byttFavoritt(slug: string) {
    if (!bruker) return;
    const alle = hentAlle();
    const mine = alle[bruker.epost] ?? [];
    alle[bruker.epost] = mine.includes(slug)
      ? mine.filter((s) => s !== slug)
      : [...mine, slug];
    localStorage.setItem(FAVORITTER_NOKKEL, JSON.stringify(alle));
    window.dispatchEvent(new Event(ENDRING_EVENT));
  }

  return { favoritter, erFavoritt, byttFavoritt };
}
