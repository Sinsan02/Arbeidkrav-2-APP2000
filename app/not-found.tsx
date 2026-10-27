import Link from "next/link";

export default function NotFound() {
    return (
        <main className="side max-w-xl text-center">
            <span className="merkelapp">404</span>
            <h1 className="tittel mt-4">Fant ikke siden</h1>
            <p className="ingress mt-2">
                Siden du leter etter finnes ikke, eller har byttet adresse.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/" className="knapp">
                    Til forsiden
                </Link>
                <Link href="/hytter" className="knapp-sekundar">
                    Se alle hytter
                </Link>
            </div>
        </main>
    );
}