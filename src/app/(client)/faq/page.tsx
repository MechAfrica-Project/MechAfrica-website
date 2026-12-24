import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { globalFaq, siteConfig } from "@/content/site-config";
import { IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { Button } from "@/components/ui/button";
import { Cutout } from "@/components/marketing/motion/Cutout";
import { FadeIn } from "@/components/marketing/motion/FadeIn";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { SlantedBand } from "@/components/marketing/SlantedBand";
import { SlantedSection } from "@/components/marketing/SlantedSection";
import { limeButton, sectionHeading } from "@/components/marketing/styles";

export const metadata: Metadata = {
  title: "FAQ | MechAfrica",
  description:
    "Frequently asked questions about MechAfrica — a digital agricultural services platform with offline-first workflows and USSD access for farmers.",
};

export default function FAQPage() {
  return (
    <>
      <section className="bg-white">
        <Container className="pb-[calc(6vw+2rem)] pt-16 md:pb-[calc(6vw+3rem)] md:pt-24">
          <FadeIn>
            <h1 className="max-w-3xl font-serif text-[36px] font-bold leading-tight tracking-tight text-primary md:text-5xl">
              Frequently asked questions
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-primary/85 lg:text-lg">
              Answers to the most common questions about MechAfrica, access methods, and how the network works.
            </p>
          </FadeIn>
        </Container>
      </section>

      {/* The sales agent fills the space beside the questions and stands behind the green band below. */}
      <SlantedSection high="right" background="bg-[#fffbe2]" className="overflow-hidden" aria-labelledby="answers-heading">
        <Container className="relative pb-[330px] md:pb-[300px] lg:pb-0">
          <div className="lg:max-w-[60%]">
            <FadeIn>
              <h2 id="answers-heading" className={cn(sectionHeading, "text-primary")}>Clear, practical answers</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-primary/85 lg:text-lg">
                Need a detail that isn’t covered here? Contact us and we’ll connect you with the right team.
              </p>
            </FadeIn>
            <FadeIn delay={0.06}>
              <FaqAccordion items={globalFaq} className="mt-8" />
            </FadeIn>
          </div>
        </Container>
        <Cutout
          src={IMAGES.marketing.marketsAgent}
          alt="Smiling MechAfrica sales agent holding a tablet"
          sizes="(min-width: 1280px) 500px, (min-width: 1024px) 400px, 280px"
          from={80}
          drift={18}
          className="absolute -bottom-3 left-1/2 w-[280px] -translate-x-1/2 lg:left-auto lg:right-[1%] lg:w-[400px] lg:translate-x-0 xl:right-[5%] xl:w-[500px]"
        />
      </SlantedSection>

      <section className="relative isolate -mt-[6vw]" aria-labelledby="help-heading">
        <SlantedBand>
          <Container className="flex flex-col gap-6 text-white md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 id="help-heading" className="font-serif text-[28px] font-bold leading-tight md:text-4xl">Need help right now?</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/90">
                Farmers can also access the platform via USSD by dialing{" "}
                <a href={siteConfig.ussd.telHref} className="font-semibold text-white underline underline-offset-4">{siteConfig.ussd.code}</a>.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/download" className={limeButton}>
                Download & access <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Button asChild variant="outline" className="h-12 rounded-full border-white/40 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white">
                <Link href="/contact">Contact support</Link>
              </Button>
            </div>
          </Container>
        </SlantedBand>
      </section>
    </>
  );
}
