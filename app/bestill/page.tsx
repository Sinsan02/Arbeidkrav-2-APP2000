import type { Metadata } from "next";
import Booking from "../components/Booking";

export const metadata: Metadata = {
  title: "Bestill – Tur-appen",
};

export default async function Bestill(props: PageProps<"/bestill">) {
  const { hytte } = await props.searchParams;
  // Booking sjekker slug-en mot hyttene fra API-et, og faller tilbake til den første.
  const startSlug = typeof hytte === "string" ? hytte : "";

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
