import type { Metadata } from "next";
import Booking from "../components/Booking";
import { finnHytte, hytter } from "../data/hytter";

export const metadata: Metadata = {
  title: "Bestill – Tur-appen",
};

export default async function Bestill(props: PageProps<"/bestill">) {
  const { hytte } = await props.searchParams;
  const startSlug =
    typeof hytte === "string" && finnHytte(hytte) ? hytte : hytter[0].slug;

  return (
    <main className="side">
      <h1 className="tittel">Bestill hytte</h1>
      <p className="ingress mt-2">
        Velg hytte, dato og hvor mange netter du vil bo. Bestillingen havner i
        handlekurven.
      </p>
      <Booking startSlug={startSlug} />
    </main>
  );
}
