import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="bg-avalanche">
      <Container className="flex min-h-[80svh] flex-col items-start justify-center pt-28 pb-16">
        <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-ocean">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> Error 404
        </p>
        <h1 className="mt-6 text-4xl font-bold text-pine sm:text-6xl">
          This page is <span className="text-windstorm">see-through.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-pine/75">
          We couldn&apos;t find what you were looking for. Head back to the home page to explore our glass solutions.
        </p>
        <ButtonLink href="/" className="mt-8">
          Back to home
        </ButtonLink>
      </Container>
    </section>
  );
}
