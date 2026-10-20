"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { useBestilling } from "./BestillingProvider";

const lenker = [
  { href: "/", tekst: "Hjem" },
  { href: "/hytter", tekst: "Hytter" },
  { href: "/bestill", tekst: "Bestill" },
  { href: "/om", tekst: "Om oss" },
  { href: "/faq", tekst: "FAQ" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { bruker, loggUt } = useAuth();
  const { reservasjoner } = useBestilling();

  return (
    <header className="sticky top-0 z-50 border-b border-skog-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-skog-600 text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              <path d="M12 3 2 20h20L12 3Zm0 5.5 3.2 5.5-1.7-.9L12 15l-1.5-1.9-1.7.9L12 8.5Z" />
            </svg>
          </span>
          <span className="text-xl font-bold text-skog-900">Tur-appen</span>
        </Link>
        <ul className="flex flex-wrap gap-1">
          {lenker.map((lenke) => {
            const aktiv =
              lenke.href === "/"
                ? pathname === "/"
                : pathname.startsWith(lenke.href);
            return (
              <li key={lenke.href}>
                <Link
                  href={lenke.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    aktiv
                      ? "bg-skog-100 text-skog-800"
                      : "text-tekst-dempet hover:bg-skog-50 hover:text-skog-700"
                  }`}
                >
                  {lenke.tekst}
                  {lenke.href === "/bestill" && reservasjoner.length > 0 && (
                    <span className="ml-1.5 rounded-full bg-skog-600 px-2 py-0.5 text-xs font-semibold text-white">
                      {reservasjoner.length}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          {bruker ? (
            <>
              <Link
                href="/favoritter"
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  pathname.startsWith("/favoritter")
                    ? "bg-skog-100 text-skog-800"
                    : "text-tekst-dempet hover:bg-skog-50 hover:text-skog-700"
                }`}
              >
                ♥ Favoritter
              </Link>
              <span className="text-sm text-tekst-dempet">
                Hei, <span className="font-semibold text-skog-800">{bruker.navn}</span>
              </span>
              <button
                type="button"
                onClick={loggUt}
                className="rounded-full px-4 py-2 text-sm font-medium text-tekst-dempet transition hover:bg-skog-50 hover:text-skog-700"
              >
                Logg ut
              </button>
            </>
          ) : (
            <>
              <Link
                href="/logg-inn"
                className="rounded-full px-4 py-2 text-sm font-medium text-tekst-dempet transition hover:bg-skog-50 hover:text-skog-700"
              >
                Logg inn
              </Link>
              <Link href="/registrer" className="knapp px-4 py-2 text-sm">
                Registrer
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
