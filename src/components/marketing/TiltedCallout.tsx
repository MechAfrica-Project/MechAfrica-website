import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/Container";
import { FadeIn } from "@/components/marketing/motion/FadeIn";
import { SlantedBand } from "@/components/marketing/SlantedBand";

/** Closing call to action. It overlaps the section above, so that section needs 6vw of spare space at its bottom. */
export function TiltedCallout({
  heading,
  description,
  primaryCta,
  secondaryCta,
}: {
  heading: string;
  description?: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <section className="relative isolate -mt-[6vw]">
      <SlantedBand>
        <Container>
          <FadeIn className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="max-w-[560px]">
              <h2 className="font-serif text-[26px] font-bold leading-tight text-white md:text-3xl lg:text-4xl">
                {heading}
              </h2>
              {description ? (
                <p className="mt-3 text-[15px] leading-relaxed text-white/90">
                  {description}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button asChild className="h-12 rounded-full bg-white px-6 text-sm font-semibold text-primary hover:bg-white/90 sm:px-8">
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
              {secondaryCta ? (
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-full border-white/40 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white sm:px-8"
                >
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              ) : null}
            </div>
          </FadeIn>
        </Container>
      </SlantedBand>
    </section>
  );
}
