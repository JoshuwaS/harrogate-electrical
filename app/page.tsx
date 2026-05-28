import type { Metadata } from "next";
import Image from "next/image";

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

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* ── Sticky mobile call bar ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex"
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
      <header style={{ backgroundColor: "#7E8893" }}>
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="inline-block shrink-0">
            <Image
              src="/header.png"
              alt="Harrogate Electrical"
              width={1101}
              height={466}
              priority
              unoptimized
              className="h-16 sm:h-20 md:h-24 w-auto"
            />
          </a>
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
            className="md:hidden flex items-center gap-2 font-bold px-4 py-2 rounded-lg text-sm text-gray-900"
            style={{ backgroundColor: "#75F8FE" }}
          >
            <PhoneIcon className="w-4 h-4" />
            Call
          </a>
        </div>
      </header>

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

      {/* ── Reviews (placeholder — swap for Google Places API) ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex text-amber-400 text-xl">★★★★★</div>
            <span className="font-bold text-gray-900 text-lg">5.0 on Google</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-12">
            What customers say
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Andrew O.", text: "Josh was excellent throughout. He helped advise and spec the work, then delivered exactly to plan. He went the extra mile to make sure everything was completed on time. Highly recommend.", stars: 5 },
              { name: "Margaret F.", text: "We can thoroughly recommend Harrogate Electrical. We asked Josh to fit several heavy light fittings at our house. He carried out this work with professionalism and his attention to detail is second to none. He completed all the work to a really high standard and made sure all the work was completed even though it meant he stayed late. We are really grateful to him and will definitely use him for all electrical work in the future.", stars: 5 },
              { name: "Richard J..", text: "Came out on an emergency basis to fix some faulty wiring. Ended up installing some new lights for us. From the outset Josh was professional in his approach, very thorough with his work and also reasonable with the cost. Id recommend him to anyone and we'll definitely using him again for further work.", stars: 5 },
            ].map((review) => (
              <div key={review.name} className="rounded-2xl p-6 border border-gray-100 bg-gray-50">
                <div className="flex text-amber-400 mb-3">{"★".repeat(review.stars)}</div>
                <p className="text-gray-700 leading-relaxed mb-4 text-sm">&ldquo;{review.text}&rdquo;</p>
                <div className="font-semibold text-gray-900 text-sm">{review.name}</div>
                <div className="text-gray-400 text-xs">Google review</div>
              </div>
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
      <footer className="text-gray-400 py-10 px-4" style={{ backgroundColor: "#2e3338" }}>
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
              <div>EICR Reports</div>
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
