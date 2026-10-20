import Link from "next/link";
import type { Hytte } from "../data/hytter";

export default function HytteKort({ hytte }: { hytte: Hytte }) {
  return (
    <Link
      href={`/hytter/${hytte.slug}`}
      className="kort group block overflow-hidden transition hover:-translate-y-1 hover:border-skog-300 hover:shadow-lg"
    >
      <div className="flex h-36 flex-col items-start justify-end gap-2 bg-gradient-to-br from-skog-300 via-skog-500 to-skog-800 p-4">
        <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-skog-800">
          {hytte.sted}
        </span>
        <h2 className="text-2xl font-bold text-white drop-shadow-sm">
          {hytte.navn}
        </h2>
      </div>
      <div className="p-6">
        <p className="line-clamp-2 text-tekst-dempet">{hytte.beskrivelse}</p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-tekst-dempet">
            {hytte.sengeplasser} senger · {hytte.hoydeMeter} moh.
          </span>
          <span className="font-semibold text-skog-600">Se mer →</span>
        </div>
      </div>
    </Link>
  );
}
