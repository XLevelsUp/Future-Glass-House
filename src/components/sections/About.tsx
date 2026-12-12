import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import Section, { Container, headingClass, leadClass } from "@/components/ui/Section";
import { about, applications } from "@/data/site";

export default function About() {
  return (
    <Section id="about" className="bg-mist">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* text first on phones, on the right on desktop */}
          <div className="lg:order-2">
            <Reveal>
              <Eyebrow>About us</Eyebrow>
              <h2 className={`mt-5 ${headingClass}`}>
                {about.title} <span className="text-windstorm">{about.accent}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={`mt-6 font-semibold text-pine ${leadClass}`}>{about.intro}</p>
              <p className="mt-4 text-base leading-relaxed text-pine/75">{about.body}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-8 flex flex-wrap gap-2">
                {applications.map((a) => (
                  <li key={a} className="rounded-full border border-ocean/15 bg-white px-4 py-2 text-sm font-semibold text-ocean">
                    {a}
                  </li>
                ))}
              </ul>
              <ButtonLink href="#services" className="mt-10">
                {about.cta}
              </ButtonLink>
            </Reveal>
          </div>

          {/* image composition —the small photo overlaps inside the frame, adding no extra spacing */}
          <Reveal className="relative lg:order-1">
            <ParallaxImage
              src="/images/panoramic-glass.webp"
              alt="Floor-to-ceiling glass wall opening a living space to a mountain lake view"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] w-[86%] rounded-3xl sm:aspect-[16/11] lg:aspect-[4/5]"
            />
            <div className="absolute right-0 bottom-0 w-[40%] overflow-hidden rounded-2xl border-[6px] border-mist shadow-2xl shadow-ocean/25 sm:w-[34%]">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/facade-curve.webp"
                  alt="Curved glass curtain-wall facade against a blue sky"
                  fill
                  sizes="(min-width: 1024px) 18vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
