import Link from "next/link";
import HytteKort from "./components/HytteKort";
import { hytter } from "./data/hytter";

export default function Home() {
  return (
    <main>
      <section className="bg-gradient-to-b from-skog-50 to-white">
        <div className="side py-20 text-center">
          <span className="merkelapp">Velkommen ut på tur</span>
          <h1 className="tittel mx-auto mt-4 max-w-2xl sm:text-5xl">
            Finn din neste hytte i norsk natur
          </h1>
          <p className="ingress mx-auto mt-4 max-w-xl">
            Fra fjellet til kysten – utforsk hytter, se fasiliteter og planlegg
            turen din.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/hytter" className="knapp">
              Se alle hytter
            </Link>
            <Link href="/om" className="knapp-sekundar">
              Les mer om oss
            </Link>
          </div>
        </div>
      </section>

      <section className="side pt-4">
        <h2 className="undertittel mb-6 text-2xl">Utvalgte hytter</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hytter.map((hytte) => (
            <HytteKort key={hytte.slug} hytte={hytte} />
          ))}
        </div>
      </section>
    </main>
  );
}
