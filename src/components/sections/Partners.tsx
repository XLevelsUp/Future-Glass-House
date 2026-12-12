import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Section, { Container, headerGap, headingClass, leadClass } from "@/components/ui/Section";
import { partners } from "@/data/site";

export default function Partners() {
  return (
    <Section id="partners" className="bg-mist">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>Premium partners</Eyebrow>
          <h2 className={`mt-5 ${headingClass}`}>
            {partners.title} <span className="text-windstorm">{partners.accent}</span>
          </h2>
          <p className={`mt-5 ${leadClass}`}>{partners.body}</p>
        </Reveal>

        <div role="list" className={`${headerGap} grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6`}>
          {partners.logos.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.05} className={i === partners.logos.length - 1 ? "col-span-2 sm:col-span-1" : ""}>
              <div
                role="listitem"
                className="flex h-28 items-center justify-center rounded-3xl bg-white px-6 shadow-[0_16px_40px_-24px_rgba(27,61,89,0.35)] transition-transform duration-500 hover:-translate-y-1"
              >
                {/* shown near their real size so the small source logos stay crisp */}
                <Image src={p.src} alt={p.name} width={p.width} height={p.height} className="h-auto w-auto max-w-full scale-[1.6]" />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
