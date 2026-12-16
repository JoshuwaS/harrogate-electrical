import Image from "next/image";
import Link from "next/link";

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
  </svg>
);

export default function SiteHeader() {
  return (
    <header className="print:hidden" style={{ backgroundColor: "#7E8893" }}>
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
        <Link href="/" className="inline-block shrink-0">
          <Image
            src="/header.png"
            alt="Harrogate Electrical"
            width={1101}
            height={466}
            priority
            unoptimized
            className="h-16 sm:h-20 md:h-24 w-auto"
          />
        </Link>
        <nav className="flex items-center gap-2 sm:gap-3 md:gap-4" aria-label="Main">
          <Link
            href="/eicr-quote"
            className="inline-flex items-center justify-center font-bold px-3.5 py-2 sm:px-4 md:px-5 md:py-2.5 rounded-lg text-sm md:text-lg text-gray-900 hover:opacity-90 transition-opacity whitespace-nowrap"
            style={{ backgroundColor: "#75F8FE" }}
          >
            EICR Quote
          </Link>
          <a
            href="tel:07837877744"
            className="hidden md:flex items-center gap-2 font-bold px-5 py-2.5 rounded-lg text-lg text-gray-900 hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "#75F8FE" }}
          >
            <PhoneIcon className="w-5 h-5" />
            07837 877744
          </a>
          <a
            href="tel:07837877744"
            className="md:hidden flex items-center gap-2 font-bold px-3.5 py-2 sm:px-4 rounded-lg text-sm text-gray-900 hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "#75F8FE" }}
          >
            <PhoneIcon className="w-4 h-4" />
            Call
          </a>
        </nav>
      </div>
    </header>
  );
}
