import type { Koordinater } from "../data/hytter";

type KartProps = {
  koordinater: Koordinater;
  navn: string;
};

// Plassholder for kart. Bytt ut innholdet med kart-API (f.eks. Leaflet eller
// Mapbox) senere – koordinatene sendes allerede inn som props.
export default function Kart({ koordinater, navn }: KartProps) {
  return (
    <div
      id="kart"
      data-lat={koordinater.lat}
      data-lng={koordinater.lng}
      aria-label={`Kart over ${navn}`}
      className="flex h-80 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-skog-200 bg-skog-50 text-skog-700"
    >
      <svg viewBox="0 0 24 24" className="h-10 w-10" fill="currentColor" aria-hidden>
        <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
      </svg>
      <p className="mt-2 font-semibold">Kart kommer her</p>
      <p className="mt-1 font-mono text-sm text-tekst-dempet">
        {koordinater.lat.toFixed(4)}° N, {koordinater.lng.toFixed(4)}° Ø
      </p>
    </div>
  );
}
