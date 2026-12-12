"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLenis } from "lenis/react";
import Logo from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { external, whatsappLink } from "@/lib/whatsapp";
import { containerClass } from "@/components/ui/Section";
import { navLinks, siteConfig } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const { scrollY } = useScroll();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Transparent over the hero; frosted-glass pill once scrolled; tucks away while scrolling down.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 60);
    setHidden(y > 500 && y > prev);
  });

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-120%" : "0%" }}
        transition={{ duration: 0.5, ease }}
        className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4"
      >
        <div className={containerClass}>
          <nav
            aria-label="Main"
            className={`flex items-center justify-between rounded-full transition-all duration-500 ${
              scrolled && !open
                ? "border border-white/60 bg-white/65 py-2.5 pr-2.5 pl-6 shadow-[0_10px_40px_-12px_rgba(21,32,38,0.25)] backdrop-blur-xl"
                : "border border-transparent py-3 pr-0 pl-0"
            }`}
          >
            <Logo />

            <ul className="hidden items-center gap-10 lg:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group relative text-[15px] font-semibold text-pine/80 transition-colors hover:text-pine"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <div className="hidden md:block">
                <ButtonLink href={whatsappLink()} {...external}>
                  Get a Quote
                </ButtonLink>
              </div>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="relative flex h-12 w-12 items-center justify-center rounded-full bg-ocean text-white lg:hidden"
              >
                <span className={`absolute h-px w-5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
                <span className={`absolute h-px w-5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-avalanche px-6 pt-32 pb-10 text-pine lg:hidden"
          >
            <ul className="space-y-2">
              {navLinks.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease, delay: 0.2 + i * 0.06 }}
                    className="block text-5xl font-medium tracking-[-0.03em]"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="space-y-6">
              <div className="text-sm text-pine/65">
                <p>{siteConfig.address.line1}</p>
                <p>{siteConfig.address.line2}</p>
                <a href={`tel:${siteConfig.phoneE164}`} className="mt-3 block text-lg text-pine">
                  {siteConfig.phone}
                </a>
              </div>
              <ButtonLink href={whatsappLink()} {...external} onClick={() => setOpen(false)}>
                Get a Quote
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
