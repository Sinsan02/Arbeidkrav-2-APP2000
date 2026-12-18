import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FavorittKnapp from "../../components/FavorittKnapp";
import Kart from "../../components/Kart";
import { hentHytte } from "../../lib/api";

type Props = {
  params: Promise<{ slug: string }>;
};

// Serverkomponent: hytta hentes fra API-et på tjeneren før siden sendes.
// fetch caches ikke som standard, så siden viser alltid det som står i databasen.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const hytte = await hentHytte(slug);
  return { title: hytte ? `${hytte.navn} – Tur-appen` : "Fant ikke hytta" };
}

export default async function HyttePage({ params }: Props) {
  const { slug } = await params;
  const hytte = await hentHytte(slug);

  if (!hytte) {
    notFound();
  }

  const fakta = [
    { etikett: "Sengeplasser", verdi: `${hytte.sengeplasser}` },
    { etikett: "Pris per person per natt", verdi: `${hytte.prisPerNatt} kr` },
    { etikett: "Høyde", verdi: `${hytte.hoydeMeter} moh.` },
    {
      etikett: "Koordinater",
      verdi: `${hytte.koordinater.lat}, ${hytte.koordinater.lng}`,
    },
  ];

  return (
    <main className="side max-w-4xl">
      <Link href="/hytter" className="lenke text-sm">
        ← Tilbake til alle hytter
      </Link>

      <div className="relative mt-6 flex h-48 flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-skog-300 via-skog-500 to-skog-800 p-6 text-center">
        <FavorittKnapp slug={hytte.slug} navn={hytte.navn} className="absolute top-4 right-4" />
        <span className="rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-skog-800">
          {hytte.sted}
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl">
          {hytte.navn}
        </h1>
      </div>

      <p className="ingress mt-6">{hytte.beskrivelse}</p>

      <Link href={`/bestill?hytte=${hytte.slug}`} className="knapp mt-6">
        Bestill denne hytta
      </Link>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fakta.map((f) => (
          <div key={f.etikett} className="kort bg-skog-50/50 p-5">
            <dt className="text-sm text-tekst-dempet">{f.etikett}</dt>
            <dd className="mt-1 text-lg font-semibold text-skog-900">{f.verdi}</dd>
          </div>
        ))}
      </dl>

      <h2 className="undertittel mt-10">Fasiliteter</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {hytte.fasiliteter.map((fasilitet) => (
          <li key={fasilitet} className="merkelapp">
            {fasilitet}
          </li>
        ))}
      </ul>

      <h2 className="undertittel mt-10 mb-3">Kart</h2>
      <Kart koordinater={hytte.koordinater} navn={hytte.navn} />
    </main>
  );
}
