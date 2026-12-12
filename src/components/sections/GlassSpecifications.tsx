"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import MediaImage from "@/components/ui/MediaImage";
import QuoteLink from "@/components/ui/QuoteLink";
import Reveal from "@/components/ui/Reveal";
import Section, { Container, headerGap, headingClass, leadClass } from "@/components/ui/Section";
import { glassSpecs } from "@/data/site";
import type { GlassSpec } from "@/types";

/**
 * Compact glass selector: pick a glass type from the list (a swipeable row on phones),
 * and a single panel shows its photo and details — one panel instead of a wall of cards.
 */
export default function GlassSpecifications() {
  const [active, setActive] = useState(0);
  const spec = glassSpecs.items[active];

  return (
    <Section id="glass-specifications" className="bg-mist">
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow>Glass specifications</Eyebrow>
          <h2 className={`mt-5 ${headingClass}`}>
            {glassSpecs.title} <span className="text-windstorm">{glassSpecs.accent}</span>
          </h2>
          <p className={`mt-5 ${leadClass}`}>{glassSpecs.body}</p>
        </Reveal>

        <Reveal delay={0.1} className={`${headerGap} grid gap-5 lg:grid-cols-12 lg:gap-8`}>
          {/* selector */}
          <div
            role="tablist"
            aria-label="Glass types"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {glassSpecs.items.map((g, i) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                id={`tab-${g.id}`}
                aria-selected={active === i}
                aria-controls="glass-panel"
                onClick={() => setActive(i)}
                className={`flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-left text-sm font-semibold whitespace-nowrap transition-colors lg:rounded-2xl lg:px-5 lg:py-4 lg:text-base ${
                  active === i ? "bg-ocean text-white" : "bg-white text-ocean hover:bg-avalanche"
                }`}
              >
                <span className={`text-xs font-bold ${active === i ? "text-ice" : "text-windstorm"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {g.title}
              </button>
            ))}
          </div>

          {/* detail panel */}
          <div id="glass-panel" role="tabpanel" aria-labelledby={`tab-${spec.id}`} className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.article
                key={spec.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="grid h-full overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-28px_rgba(27,61,89,0.4)] md:grid-cols-2"
              >
                <MediaImage
                  src={spec.image}
                  alt={spec.imageAlt}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="aspect-[4/3] md:aspect-auto md:min-h-[360px]"
                />
                <SpecDetails spec={spec} />
              </motion.article>
            </AnimatePresence>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

function SpecDetails({ spec }: { spec: GlassSpec }) {
  return (
    <div className="flex flex-col justify-center p-6 sm:p-8">
      <h3 className="text-2xl font-bold text-pine sm:text-3xl">{spec.title}</h3>

      {spec.layers && (
        <ol className="mt-4 flex flex-wrap gap-2">
          {spec.layers.map((l, i) => (
            <li key={l} className="inline-flex items-center gap-1.5 rounded-full bg-ocean px-3 py-1 text-xs font-semibold text-white">
              <span className="text-ice">{i + 1}</span> {l}
            </li>
          ))}
        </ol>
      )}

      {spec.interlayers && (
        <div className="mt-4">
          <p className="text-sm font-semibold text-pine/70">Interlayer options</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {spec.interlayers.map((l) => (
              <span key={l.name} className="rounded-xl bg-avalanche py-3 text-center text-base font-bold text-ocean">
                {l.name}
              </span>
            ))}
          </div>
          {spec.interlayers
            .filter((l) => l.text)
            .map((l) => (
              <p key={l.name} className="mt-4 text-[15px] leading-relaxed text-pine/75">
                <span className="font-semibold text-pine">{l.name}</span> — {l.text}
              </p>
            ))}
        </div>
      )}

      {spec.points.length > 0 && (
        <ul className="mt-5 space-y-3">
          {spec.points.map((p) => (
            <li key={p.title} className="flex gap-3">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-windstorm" />
              <p className="text-[15px] leading-relaxed text-pine/75">
                <span className="font-semibold text-pine">{p.title}</span> — {p.text}
              </p>
            </li>
          ))}
        </ul>
      )}

      <div>
        <QuoteLink item={spec.title} />
      </div>
    </div>
  );
}
