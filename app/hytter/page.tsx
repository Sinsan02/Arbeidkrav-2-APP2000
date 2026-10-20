import type { Metadata } from "next";
import HytteKort from "../components/HytteKort";
import { hytter } from "../data/hytter";

export const metadata: Metadata = {
  title: "Hytter – Tur-appen",
};

export default function Hytter() {
  return (
    <main className="side">
      <h1 className="tittel">Hytter</h1>
      <p className="ingress mt-2">
        Utforsk alle hyttene våre og finn den som passer din tur.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {hytter.map((hytte) => (
          <HytteKort key={hytte.slug} hytte={hytte} />
        ))}
      </div>
    </main>
  );
}
