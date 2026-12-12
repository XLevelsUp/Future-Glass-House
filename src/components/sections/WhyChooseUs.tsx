import { Gem, HeartHandshake, LayoutGrid, ShieldCheck, Sun } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { external, whatsappLink } from "@/lib/whatsapp";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Section, { Container, headerGap, headingClass, leadClass } from "@/components/ui/Section";
import { whyChooseUs } from "@/data/site";

const icons = [Gem, LayoutGrid, ShieldCheck, Sun, HeartHandshake];

export default function WhyChooseUs() {
  return (
    <Section id="why-us" className="overflow-hidden bg-gradient-to-br from-ice via-avalanche to-frost">
      {/* soft light blooms */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-windstorm/20 blur-3xl" />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>Why choose us</Eyebrow>
          <h2 className={`mt-5 ${headingClass}`}>
            {whyChooseUs.title} <span className="text-windstorm">{whyChooseUs.accent}</span>
          </h2>
          <p className={`mt-5 ${leadClass}`}>{whyChooseUs.body}</p>
        </Reveal>

        <div className={`${headerGap} grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6`}>
          {whyChooseUs.features.map((f, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={f.title} delay={i * 0.06}>
                <article className="group h-full rounded-3xl bg-white/85 p-7 shadow-[0_20px_50px_-24px_rgba(27,61,89,0.35)] backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_30px_60px_-24px_rgba(27,61,89,0.45)] sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ocean text-white transition-colors duration-500 group-hover:bg-windstorm">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <span className="text-4xl font-extrabold text-ice">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-pine">{f.title}</h3>
                  <p className="mt-2 text-base font-semibold text-ocean">{f.text}</p>
                  {f.detail && <p className="mt-2 text-[15px] leading-relaxed text-pine/70">{f.detail}</p>}
                </article>
              </Reveal>
            );
          })}

          {/* call-to-action tile completes the grid */}
          <Reveal delay={0.3}>
            <article className="flex h-full flex-col justify-between gap-8 rounded-3xl bg-ocean p-7 text-white sm:p-8">
              <div>
                <h3 className="text-2xl leading-snug font-bold">{whyChooseUs.ctaTitle}</h3>
                <p className="mt-3 text-base leading-relaxed text-ice/90">{whyChooseUs.ctaText}</p>
              </div>
              <ButtonLink href={whatsappLink()} {...external} variant="ice" className="self-start">
                Request a Quote
              </ButtonLink>
            </article>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
