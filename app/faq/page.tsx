import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ – Tur-appen",
};

const sporsmal = [
  {
    sporsmal: "Hvordan finner jeg en hytte?",
    svar: "Gå til «Hytter» i menyen og klikk på hytta du vil vite mer om.",
  },
  {
    sporsmal: "Kan jeg se hvor hytta ligger?",
    svar: "Ja, hver hytte har koordinater og en egen kartseksjon på sin side.",
  },
  {
    sporsmal: "Hvem står bak Tur-appen?",
    svar: "Appen er laget av Gruppe 3 som en del av et skoleprosjekt.",
  },
];

export default function Faq() {
  return (
    <main className="side max-w-3xl">
      <h1 className="tittel">FAQ</h1>
      <p className="ingress mt-2">Svar på vanlige spørsmål.</p>
      <div className="mt-8 space-y-3">
        {sporsmal.map((s) => (
          <details key={s.sporsmal} className="kort group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-skog-900">
              {s.sporsmal}
              <span className="text-xl text-skog-500 transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-tekst-dempet">{s.svar}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
