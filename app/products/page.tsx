import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Products",
  description: "Morow One — the loudspeaker MOROW is built around.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Products"
        title="Morow One."
        description="One speaker, refined rather than replaced. Everything we learn goes back into this one."
      />
      <div className="section-pad pb-40 md:pb-56">
        <div className="mx-auto max-w-content grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="h-[380px] md:h-[560px] w-full rounded-3xl bg-gradient-to-b from-[#241511] to-[#0c0a09] flex items-center justify-center">
            <div className="relative h-40 w-40">
              <div className="absolute inset-0 rounded-full border border-bronze/30" />
              <div className="absolute inset-6 rounded-full border border-bronze/50" />
            </div>
          </div>
          <div>
            <p className="font-utility text-[10px] uppercase tracking-[0.3em] text-bronze mb-4">
              Bookshelf
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-warm-white mb-6 leading-[1.05]">
              Morow One
            </h2>
            <p className="text-text-gray leading-relaxed max-w-md mb-10">
              A compact monitor with a full-range soul. Hand-finished walnut,
              carbon-loaded drivers, and enough headroom to fill a room twice
              its size.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 px-8 py-4 font-utility text-xs uppercase tracking-[0.25em] text-warm-white hover:border-bronze hover:bg-bronze/10 transition-all"
            >
              Enquire
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
