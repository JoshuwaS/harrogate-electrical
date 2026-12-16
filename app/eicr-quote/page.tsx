import type { Metadata } from "next";
import EicrQuoteCalculator from "@/components/EicrQuoteCalculator";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Instant EICR Quote Calculator | Harrogate Electrical",
  description:
    "Get an instant fixed-price EICR quote for domestic properties across Harrogate and North Yorkshire.",
};

export default function EicrQuotePage() {
  return (
    <main className="min-h-screen bg-[#22262A] print:bg-white print:py-0">
      <SiteHeader />
      <div className="py-12 px-4 print:p-0">
        <EicrQuoteCalculator />
      </div>
    </main>
  );
}
