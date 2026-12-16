import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Electrician in Harrogate | Harrogate Electrical | NAPIT Registered",
  description:
    "Local NAPIT registered electrician covering Harrogate, Knaresborough, Wetherby, Ripon and surrounding areas. Minor works, installations, fault finding and EICR reports. Call 07837 877744.",
};

// Brand colours:  Slate #7E8893  |  Cyan #75F8FE  |  Dark #2e3338

const services = [
  {
    title: "Minor Works",
    description:
      "No job too small. Sockets, switches, lights and small electrical tasks carried out quickly and to a high standard.",
    icon: "🔌",
  },
  {
    title: "Design & Installation",
    description:
      "New circuits, consumer units, outbuilding power and full electrical installations explained in plain English.",
    icon: "⚡",
  },
  {
    title: "Fault Finding",
    description:
      "Lost power or suspect a fault? Fast diagnosis and repair to get you back up and running safely.",
    icon: "🔦",
  },
  {
    title: "EICR Reports",
    description:
      "Electrical Installation Condition Reports for landlords and homeowners. Certificates issued on completion.",
    icon: "📋",
  },
];

const areas = [
  "Harrogate",
  "Knaresborough",
  "Wetherby",
  "Ripon",
  "North Leeds",
  "Spofforth",
  "Kirk Hammerton",
  "Surrounding villages",
];

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
  </svg>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.849L0 24l6.335-1.505A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.001-1.366l-.36-.214-3.727.977.994-3.63-.235-.374A9.818 9.818 0 1112 21.818z" />
  </svg>
);

const GoogleGIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

const StarIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 20 20" fill="#FBBC05" aria-hidden="true">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const reviews = [
  {
    name: "Andrew O.",
    initials: "AO",
    avatarBg: "#4285F4",
    text: "Josh was excellent throughout. He helped advise and spec the work, then delivered exactly to plan. He went the extra mile to make sure everything was completed on time. Highly recommend.",
    stars: 5,
  },
  {
    name: "Margaret F.",
    initials: "MF",
    avatarBg: "#34A853",
    text: "We can thoroughly recommend Harrogate Electrical. We asked Josh to fit several heavy light fittings at our house. He carried out this work with professionalism and his attention to detail is second to none. He completed all the work to a really high standard and made sure all the work was completed even though it meant he stayed late. We are really grateful to him and will definitely use him for all electrical work in the future.",
    stars: 5,
  },
  {
    name: "Richard J.",
    initials: "RJ",
    avatarBg: "#EA4335",
    text: "Came out on an emergency basis to fix some faulty wiring. Ended up installing some new lights for us. From the outset Josh was professional in his approach, very thorough with his work and also reasonable with the cost. Id recommend him to anyone and we'll definitely using him again for further work.",
    stars: 5,
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* ── Sticky mobile call bar ── */}
      <div
        className="print:hidden fixed bottom-0 left-0 right-0 z-50 md:hidden flex"
        style={{ backgroundColor: "#7E8893" }}
      >
        <a
          href="tel:07837877744"
          className="flex-1 flex items-center justify-center gap-2 py-4 font-bold text-lg border-r border-white/20"
          style={{ color: "#75F8FE" }}
        >
          <PhoneIcon className="w-5 h-5" />
          Call now
        </a>
        <a
          href="https://wa.me/447837877744"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-4 font-bold text-lg bg-green-600 text-white"
        >
          <WhatsAppIcon className="w-5 h-5" />
          WhatsApp
        </a>
      </div>

      {/* ── Header ── */}
      <SiteHeader />

      {/* ── Hero ── */}
      <section
        className="text-white py-20 px-4"
        style={{ background: "linear-gradient(135deg, #3a4148 0%, #7E8893 100%)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div
            className="inline-flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full mb-6 border border-white/20"
            style={{ backgroundColor: "rgba(117,248,254,0.12)", color: "#75F8FE" }}
          >
            <span className="w-2 h-2 bg-green-400 rounded-full" />
            Available in Harrogate &amp; surrounding areas
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
            Your local electrician
            <br />
            <span style={{ color: "#75F8FE" }}>in Harrogate</span>
          </h1>
          <p className="text-xl mb-10 max-w-2xl leading-relaxed text-white/80">
            NAPIT registered electrician covering Harrogate, Knaresborough,
            Wetherby, Ripon and the surrounding villages. Professional,
            friendly, and no job is too small.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:07837877744"
              className="inline-flex items-center justify-center gap-3 font-bold px-8 py-4 rounded-xl text-xl hover:opacity-90 transition-opacity shadow-lg text-gray-900"
              style={{ backgroundColor: "#75F8FE" }}
            >
              <PhoneIcon className="w-6 h-6" />
              07837 877744
            </a>
            <a
              href="https://wa.me/447837877744"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-xl text-xl transition-colors shadow-lg"
            >
              <WhatsAppIcon className="w-6 h-6" />
              WhatsApp us
            </a>
          </div>
          <div className="flex flex-wrap gap-6 mt-12 text-sm text-white/70">
            {["NAPIT Registered", "Fully insured", "Free quotes", "No job too small"].map((b) => (
              <div key={b} className="flex items-center gap-2">
                <span style={{ color: "#75F8FE" }} className="text-lg">✓</span> {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Electrical services
          </h2>
          <p className="text-gray-500 mb-12 text-lg">
            Domestic and commercial work across Harrogate and North Yorkshire.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="text-3xl mb-4">{service.icon}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                {service.title === "EICR Reports" && (
                  <Link
                    href="/eicr-quote"
                    className="mt-4 inline-flex items-center text-sm font-semibold hover:opacity-80"
                    style={{ color: "#2e3338" }}
                  >
                    Get an instant EICR quote →
                  </Link>
                )}
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href="tel:07837877744"
              className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-xl text-lg hover:opacity-90 transition-opacity"
              style={{ backgroundColor: "#7E8893" }}
            >
              Get a free quote — 07837 877744
            </a>
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                What customers say
              </h2>
              <p className="text-gray-500 mt-2 text-base">
                Real 5-star Google reviews from homeowners and landlords across Harrogate.
              </p>
            </div>

            <a
              href="https://www.google.com/search?q=Harrogate+Electrical+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 self-start md:self-auto rounded-2xl bg-white border border-gray-200 px-5 py-3.5 shadow-sm hover:shadow-md hover:border-gray-300 transition-all"
            >
              <GoogleGIcon className="w-8 h-8 shrink-0" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-gray-900 text-xl leading-none">5.0</span>
                  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4" />
                    ))}
                  </div>
                </div>
                <div className="text-xs text-gray-500 mt-1 font-medium">
                  Google Reviews · Read on Google →
                </div>
              </div>
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="rounded-2xl p-6 border border-gray-200/80 bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                        style={{ backgroundColor: review.avatarBg }}
                        aria-hidden="true"
                      >
                        {review.initials}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-sm leading-tight">
                          {review.name}
                        </div>
                        <div className="text-gray-400 text-xs mt-0.5">Google review</div>
                      </div>
                    </div>
                    <GoogleGIcon className="w-5 h-5 shrink-0" />
                  </div>

                  <div className="flex items-center gap-0.5 mb-3" aria-label={`${review.stars} out of 5 stars`}>
                    {Array.from({ length: review.stars }).map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4" />
                    ))}
                  </div>

                  <p className="text-gray-700 leading-relaxed text-sm">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-gray-100 flex items-center gap-1.5 text-xs text-gray-400">
                  <svg className="w-3.5 h-3.5 text-[#34A853]" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Posted on Google
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Areas covered ── */}
      <section className="py-20 px-4 text-white" style={{ backgroundColor: "#7E8893" }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Areas covered</h2>
          <p className="mb-10 text-lg text-white/70">
            Based in Harrogate, covering all of the surrounding towns and villages.
          </p>
          <div className="flex flex-wrap gap-3 mb-12">
            {areas.map((area) => (
              <span
                key={area}
                className="border border-white/30 px-4 py-2 rounded-full text-sm font-medium"
                style={{ backgroundColor: "rgba(117,248,254,0.15)", color: "#75F8FE" }}
              >
                {area}
              </span>
            ))}
          </div>
          <p className="text-sm text-white/60">
            Not sure if we cover your area? Give us a call and we&apos;ll let you know.
          </p>
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="py-20 px-4" style={{ backgroundColor: "#75F8FE" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-gray-700 text-lg mb-8">
            Call or WhatsApp for a free, no-obligation quote. We&apos;ll get back to you quickly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:07837877744"
              className="inline-flex items-center justify-center gap-3 bg-gray-900 hover:bg-gray-800 text-white font-bold px-8 py-4 rounded-xl text-xl transition-colors"
            >
              <PhoneIcon className="w-6 h-6" />
              07837 877744
            </a>
            <a
              href="https://wa.me/447837877744"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-4 rounded-xl text-xl transition-colors"
            >
              <WhatsAppIcon className="w-6 h-6" />
              WhatsApp us
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="print:hidden text-gray-400 py-10 px-4" style={{ backgroundColor: "#2e3338" }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between gap-6">
          <div>
            <Image
              src="/header.png"
              alt="Harrogate Electrical"
              width={1101}
              height={466}
              unoptimized
              className="h-16 sm:h-20 w-auto mb-2"
            />
          </div>
          <div className="text-sm space-y-1">
            <div>
              <a href="tel:07837877744" className="font-medium hover:opacity-80 transition-opacity" style={{ color: "#75F8FE" }}>
                07837 877744
              </a>
            </div>
            <div>
              <a href="mailto:enquiries@harrogateelectrical.co.uk" className="hover:text-white transition-colors">
                enquiries@harrogateelectrical.co.uk
              </a>
            </div>
          </div>
          <div className="text-sm">
            <div className="text-white font-medium mb-2">Services</div>
            <div className="space-y-1">
              <div>Minor Works</div>
              <div>Design &amp; Installation</div>
              <div>Fault Finding</div>
              <div>
                <Link href="/eicr-quote" className="hover:text-white transition-colors">
                  EICR Reports
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-5xl mx-auto border-t border-white/10 mt-8 pt-6 text-xs text-center">
          © {new Date().getFullYear()} Harrogate Electrical. All rights reserved. NAPIT Registered.
        </div>
      </footer>

      {/* Spacer for mobile sticky bar */}
      <div className="h-16 md:hidden" />
    </main>
  );
}
