"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { external, whatsappLink } from "@/lib/whatsapp";
import GlassHouse from "@/components/ui/GlassHouse";
import { Container } from "@/components/ui/Section";
import { fadeUp } from "@/lib/animations";
import { applications, hero } from "@/data/site";

/**
 * Simple, light "blueprint" hero: the message on one side, and a house that
 * assembles itself out of glass panes on the other — we build homes in glass.
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-avalanche"
      style={{
        backgroundImage:
          "linear-gradient(rgba(27,61,89,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(27,61,89,0.07) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      {/* soften the blueprint grid towards the edges */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-avalanche)_85%)]" />

      <Container className="relative grid items-center gap-12 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[100svh] lg:grid-cols-2 lg:gap-8 lg:py-28">
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-ocean shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> {hero.kicker}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="mt-6 text-[2.6rem] leading-[1.02] font-bold tracking-tight text-pine sm:text-6xl xl:text-7xl"
          >
            {hero.title} <span className="text-windstorm">{hero.accent}</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
            className="mt-6 max-w-xl text-base leading-relaxed text-pine/80 sm:text-lg"
          >
            {hero.lead}
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.4} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink()} {...external}>Get a Quote on WhatsApp</ButtonLink>
            <ButtonLink href="#services" variant="outline-dark" className="bg-white/70">
              Explore Services
            </ButtonLink>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-pine/80"
          >
            {applications.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-windstorm" /> {a}
              </li>
            ))}
          </motion.ul>
        </div>

        <GlassHouse className="mx-auto w-full max-w-xl px-2 sm:px-6 lg:max-w-none" />
      </Container>
    </section>
  );
}
