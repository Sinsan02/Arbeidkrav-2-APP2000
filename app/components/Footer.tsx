import Link from "next/link";

export default function Footer() {
  const år = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-skog-900 text-skog-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm">&copy; {år} Tur-appen – Gruppe 3</p>
        <ul className="flex gap-6 text-sm">
          <li>
            <Link href="/hytter" className="hover:text-white">
              Hytter
            </Link>
          </li>
          <li>
            <Link href="/om" className="hover:text-white">
              Om oss
            </Link>
          </li>
          <li>
            <Link href="/faq" className="hover:text-white">
              FAQ
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
