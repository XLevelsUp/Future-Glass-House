import Image from "next/image";
import { Info, Layers, LayoutTemplate, ShieldCheck, Zap } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Section, { Container } from "@/components/ui/Section";
import { toughenedGlass } from "@/data/site";

const icons = [Zap, ShieldCheck, Layers, LayoutTemplate];

export default function ToughenedGlass() {
  return (
    <Section id="toughened-glass" className="bg-avalanche">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] bg-ocean text-white shadow-[0_40px_80px_-30px_rgba(27,61,89,0.6)]">
            <div className="grid lg:grid-cols-2">
              <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
                <Eyebrow dark>Toughened glass</Eyebrow>
                <h2 className="mt-5 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  Strength you can <span className="text-ice">see through.</span>
                </h2>
                <p className="mt-5 text-lg font-semibold text-white sm:text-xl">{toughenedGlass.kicker}</p>
                <p className="mt-4 text-base leading-relaxed text-ice/90 sm:text-lg">{toughenedGlass.intro}</p>
              </div>
              <div className="relative min-h-[260px] sm:min-h-[360px] lg:min-h-[520px]">
                <Image
                  src="/images/toughened-glass.webp"
                  alt="Edges of thick toughened glass panels showing their green tint"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {toughenedGlass.features.map((f, i) => {
                const Icon = icons[i];
                return (
                  <div key={f.title} className="bg-ocean p-7 sm:p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-ice">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ice/80">{f.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 flex gap-3 rounded-2xl bg-white/80 p-5 text-sm leading-relaxed text-pine/75 sm:p-6">
            <Info size={18} className="mt-0.5 shrink-0 text-windstorm" />
            {toughenedGlass.disclaimer}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
