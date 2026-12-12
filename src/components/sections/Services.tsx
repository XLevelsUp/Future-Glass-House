import { CheckCircle2 } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import MediaImage from "@/components/ui/MediaImage";
import QuoteLink from "@/components/ui/QuoteLink";
import Reveal from "@/components/ui/Reveal";
import Section, { Container, headerGap, headingClass, leadClass } from "@/components/ui/Section";
import { services, servicesIntro } from "@/data/site";
import type { Service } from "@/types";

const total = String(services.length).padStart(2, "0");

/**
 * Services as alternating rows: photo and text side by side, sized to their content,
 * with one fixed gap between rows — no stretched panels, no empty space.
 */
export default function Services() {
  return (
    <Section id="services" className="bg-frost">
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow>Our services</Eyebrow>
          <h2 className={`mt-5 ${headingClass}`}>
            {servicesIntro.title} <span className="text-windstorm">{servicesIntro.accent}</span>
          </h2>
          <p className={`mt-5 ${leadClass}`}>{servicesIntro.body}</p>
        </Reveal>

        {/* quick links to each service */}
        <Reveal delay={0.1}>
          <ul className="mt-8 flex flex-wrap gap-2">
            {services.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-pine/10 bg-white/70 px-4 py-2 text-sm font-semibold text-ocean transition-colors hover:bg-ocean hover:text-white"
                >
                  <span className="text-windstorm">{String(i + 1).padStart(2, "0")}</span> {s.title}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className={`${headerGap} space-y-6 lg:space-y-8`}>
          {services.map((s, i) => (
            <ServiceRow key={s.id} service={s} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ServiceMedia({ service }: { service: Service }) {
  if (service.variants) {
    return (
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {service.variants.map((v) => (
          <MediaImage
            key={v.title}
            src={v.image}
            alt={v.imageAlt}
            label={v.title}
            sizes="(min-width: 768px) 25vw, 50vw"
            className="aspect-[3/4] rounded-2xl"
          />
        ))}
      </div>
    );
  }
  const portrait = service.imageShape === "portrait";
  return (
    <MediaImage
      src={service.image}
      alt={service.imageAlt ?? service.title}
      sizes={portrait ? "(min-width: 768px) 260px, 70vw" : "(min-width: 768px) 50vw, 100vw"}
      className={portrait ? "mx-auto aspect-[3/4] w-full max-w-[260px] rounded-2xl" : "aspect-[4/3] rounded-2xl"}
    />
  );
}

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const flip = index % 2 === 1;
  return (
    <Reveal>
      <article
        id={service.id}
        className="grid scroll-mt-28 items-center gap-6 rounded-3xl bg-white/65 p-4 sm:p-6 md:grid-cols-2 lg:gap-12 lg:p-8"
      >
        <div className={flip ? "md:order-2" : ""}>
          <ServiceMedia service={service} />
        </div>

        <div className="px-2 pb-2 sm:px-0 sm:pb-0">
          <span className="inline-flex rounded-full bg-ocean px-3 py-1 text-xs font-bold text-white">
            {String(index + 1).padStart(2, "0")} / {total}
          </span>
          <h3 className="mt-4 text-2xl font-bold text-pine sm:text-3xl">{service.title}</h3>
          <p className="mt-3 text-base leading-relaxed font-medium text-ocean sm:text-lg">{service.tagline}</p>

          {service.features && (
            <ul className="mt-6 space-y-4">
              {service.features.map((f) => (
                <li key={f.title} className="flex gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-windstorm" />
                  <p className="text-base leading-relaxed text-pine/75">
                    <span className="font-semibold text-pine">{f.title}</span> — {f.text}
                  </p>
                </li>
              ))}
            </ul>
          )}

          {service.variants && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.variants.map((v) => (
                <div key={v.title} className="rounded-2xl bg-frost p-4">
                  <h4 className="text-base font-bold text-ocean">{v.title}</h4>
                  <ul className="mt-3 space-y-2.5">
                    {v.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[15px] leading-relaxed text-pine/75">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-windstorm" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {service.note && (
            <p className="mt-6 inline-flex rounded-full bg-ice px-4 py-2 text-sm font-semibold text-ocean">{service.note}</p>
          )}

          <div>
            <QuoteLink item={service.title} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}
