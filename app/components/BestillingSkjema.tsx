"use client";

import type { Hytte } from "../data/hytter";

type BestillingSkjemaProps = {
  hytter: Hytte[];
  slug: string;
  startdato: string;
  netter: number;
  personer: number;
  maksPersoner: number;
  pris: number;
  onSlugChange: (slug: string) => void;
  onStartdatoChange: (startdato: string) => void;
  onNetterChange: (netter: number) => void;
  onPersonerChange: (personer: number) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};

export default function BestillingSkjema({
  hytter,
  slug,
  startdato,
  netter,
  personer,
  maksPersoner,
  pris,
  onSlugChange,
  onStartdatoChange,
  onNetterChange,
  onPersonerChange,
  onSubmit,
}: BestillingSkjemaProps) {
  return (
    <form onSubmit={onSubmit} className="kort space-y-5 p-6 sm:p-8">
      <div>
        <label htmlFor="hytte" className="etikett">Hytte</label>
        <select
          id="hytte"
          value={slug}
          onChange={(e) => onSlugChange(e.target.value)}
          className="felt"
        >
          {hytter.map((hytte) => (
            <option key={hytte.slug} value={hytte.slug}>
              {hytte.navn} – {hytte.sted} ({hytte.prisPerNatt} kr per person per natt)
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="startdato" className="etikett">Fra dato</label>
        <input
          id="startdato"
          type="date"
          required
          value={startdato}
          onChange={(e) => onStartdatoChange(e.target.value)}
          className="felt"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="netter" className="etikett">Antall netter</label>
          <input
            id="netter"
            type="number"
            required
            min={1}
            max={30}
            value={netter}
            onChange={(e) => onNetterChange(Number(e.target.value))}
            className="felt"
          />
        </div>
        <div>
          <label htmlFor="personer" className="etikett">Antall personer</label>
          <input
            id="personer"
            type="number"
            required
            min={1}
            max={maksPersoner}
            value={personer}
            onChange={(e) => onPersonerChange(Number(e.target.value))}
            className="felt"
          />
          <p className="mt-1.5 text-sm text-tekst-dempet">
            Hytta har {maksPersoner} sengeplasser.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-skog-100 pt-5">
        <p className="text-tekst-dempet">
          Pris:{" "}
          <span className="text-lg font-semibold text-skog-900">
            {pris.toLocaleString("nb-NO")} kr
          </span>
        </p>
        <button type="submit" className="knapp">
          Legg i handlekurv
        </button>
      </div>
    </form>
  );
}
