"use client";

import { motion } from "framer-motion";

export default function Collection() {
  return (
    <section className="relative bg-bg py-40 md:py-56 section-pad">
      <div className="mx-auto max-w-content">
        <div className="mb-24 md:mb-32 max-w-2xl">
          <p className="eyebrow mb-6">The Collection</p>
          <h2 className="font-display font-medium text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] text-warm-white">
            One speaker. No compromise.
          </h2>
          <p className="mt-8 text-text-gray font-body leading-relaxed max-w-md">
            Morow One is where we started, and where every idea we build on
            still gets tested first.
          </p>
        </div>

        <motion.a
          href="/products"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="group relative grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center rounded-3xl bg-card border border-white/5 p-10 md:p-20"
        >
          <div className="relative h-[360px] md:h-[520px] w-full rounded-2xl bg-gradient-to-b from-[#2b1c14] to-[#0c0a09] overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-40 w-40 rounded-full border border-bronze/30" />
              <div className="absolute h-24 w-24 rounded-full border border-bronze/50" />
            </div>
          </div>

          <div>
            <p className="font-utility text-[10px] uppercase tracking-[0.3em] text-bronze mb-4">
              Bookshelf
            </p>
            <h3 className="font-display text-4xl md:text-5xl text-warm-white mb-6 leading-[1.05]">
              Morow One
            </h3>
            <p className="text-text-gray leading-relaxed max-w-sm">
              A compact monitor with a full-range soul. Hand-finished walnut,
              carbon-loaded drivers, and enough headroom to fill a room twice
              its size.
            </p>
            <span className="mt-10 inline-flex items-center gap-3 font-utility text-xs uppercase tracking-[0.25em] text-warm-white">
              Discover
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </div>
        </motion.a>
      </div>
    </section>
  );
}
