import Link from "next/link";
import HytteListe from "./components/HytteListe";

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
        <HytteListe antall={3} className="" />
      </section>
    </main>
  );
}
