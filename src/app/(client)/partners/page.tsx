import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { founder, partners, siteConfig } from "@/content/site-config";
import { IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { Cutout } from "@/components/marketing/motion/Cutout";
import { FadeIn } from "@/components/marketing/motion/FadeIn";
import { SlantedBand } from "@/components/marketing/SlantedBand";
import { SlantedSection } from "@/components/marketing/SlantedSection";
import { limeButton, sectionHeading } from "@/components/marketing/styles";

export const metadata: Metadata = {
  title: "Our partners",
  description: "The organisations supporting MechAfrica, and the produce buyers and equipment suppliers joining our Markets network.",
  alternates: { canonical: "/partners" },
};

const logoCard = "flex min-h-36 flex-col items-center justify-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-primary/10";

export default function PartnersPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-[calc(6vw+200px)] bg-[#a7ec33] md:h-[calc(6vw+170px)] lg:h-[calc(6vw+230px)]"
          style={{ clipPath: "polygon(0 9vw, 100% 0, 100% 100%, 0 100%)" }}
        />
        <Cutout
          src={IMAGES.marketing.cutoutPartners}
          alt="A farmer and a produce buyer carrying a crate of tomatoes together"
          sizes="(min-width: 1280px) 680px, (min-width: 1024px) 560px, (min-width: 768px) 385px, 340px"
          priority
          from={90}
          drift={20}
          className="absolute -bottom-3 left-1/2 w-[340px] -translate-x-1/2 md:left-auto md:-right-[10px] md:w-[385px] md:translate-x-0 lg:right-[3%] lg:w-[560px] xl:right-[6%] xl:w-[680px]"
        />
        <Container className="relative pb-[calc(6vw+320px)] pt-14 md:pb-[calc(6vw+190px)] md:pt-20 lg:pb-[calc(6vw+260px)] lg:pt-28">
          <FadeIn className="md:max-w-[46%]">
            <p className="text-sm font-semibold text-primary">Better, together</p>
            <h1 className="mt-3 font-serif text-[32px] font-bold leading-[1.15] tracking-tight text-primary md:text-4xl lg:text-5xl xl:text-[56px]">Strong partnerships. More possibilities.</h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-primary/85 lg:text-lg">Connecting the people who grow, the businesses that buy, and the tools that move agriculture forward.</p>
          </FadeIn>
        </Container>
      </section>

      <SlantedSection high="right" background="bg-white" aria-labelledby="foundation-heading">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div>
            <h2 id="foundation-heading" className={cn(sectionHeading, "text-primary")}>Built by MechLink. Backed by partners.</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-primary/85 lg:text-lg">MechAfrica scaled through SAMA, led by Agrinvest with funding from AGRA.</p>
          </div>
          <FadeIn className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <a href={founder.url} target="_blank" rel="noopener noreferrer" className={`${logoCard} transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary`}>
              <Image src={founder.image} alt={founder.name} width={150} height={65} className="h-14 w-full object-contain" />
              <span className="text-center text-xs font-semibold text-primary/80">{founder.note}</span>
            </a>
            {partners.map((partner) => (
              <div key={partner.name} className={logoCard}>
                <Image src={partner.image} alt={partner.name} width={150} height={65} className="h-14 w-full object-contain" />
                <span className="text-center text-xs font-semibold text-primary/80">{partner.name}</span>
              </div>
            ))}
          </FadeIn>
        </Container>
      </SlantedSection>

      <SlantedSection high="left" background="bg-[#fffbe2]" className="overflow-hidden" aria-labelledby="network-heading">
        <Container>
          <p className="text-sm font-semibold text-primary">Introducing the Markets network</p>
          <h2 id="network-heading" className={cn(sectionHeading, "mt-3 text-primary")}>New connections. Shared opportunity.</h2>

          <div className="mt-10 grid gap-14 md:grid-cols-2 md:gap-10 lg:mt-14 lg:gap-16">
            <div>
              <div className="relative h-60 overflow-hidden [clip-path:polygon(0_2.25rem,100%_0,100%_calc(100%-2.25rem),0_100%)] lg:h-80">
                <Image src="/images/marketing/markets-produce.webp" alt="Illustrative scene of produce verification at a farm collection point" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-[60%_center]" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-bold text-primary">Produce buyers & processors</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-primary/85">Receive verified produce opportunities matched to your crop needs. Coordinate with MechAfrica sales agents.</p>
              <p className="mt-4 max-w-md text-[13px] leading-relaxed text-primary/75">Buyer onboarding is managed by MechAfrica. The directory stays private.</p>
            </div>

            <div>
              <div className="relative h-60 lg:h-80">
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[62%] bg-[#a7ec33] [clip-path:polygon(0_2.25rem,100%_0,100%_calc(100%-2.25rem),0_100%)]" />
                <Cutout
                  src={IMAGES.marketing.marketsDrone}
                  alt="Agricultural spraying drone in flight"
                  sizes="(min-width: 1024px) 300px, 190px"
                  from={60}
                  drift={40}
                  rise={12}
                  tilt={-1.2}
                  className="absolute -top-4 right-0 w-[190px] md:top-3 lg:-top-6 lg:w-[300px]"
                />
                <Cutout
                  src={IMAGES.marketing.marketsTractor}
                  alt="Orange tractor"
                  sizes="(min-width: 1024px) 350px, 230px"
                  from={-60}
                  drift={16}
                  className="absolute bottom-3 left-0 w-[230px] lg:bottom-4 lg:left-2 lg:w-[350px]"
                />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-bold text-primary">Equipment suppliers</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-primary/85">Connect tractors and agricultural drones with the service providers who need them, through agent-coordinated requests.</p>
              <p className="mt-4 max-w-md text-[13px] leading-relaxed text-primary/75">Product options, availability and terms are confirmed per request.</p>
            </div>
          </div>
        </Container>
      </SlantedSection>

      <section className="relative isolate -mt-[6vw]" aria-labelledby="grow-heading">
        <SlantedBand>
          <Container className="flex flex-col justify-between gap-7 text-white md:flex-row md:items-center">
            <div>
              <h2 id="grow-heading" className="font-serif text-[28px] font-bold leading-tight md:text-4xl">Let’s grow the network.</h2>
              <p className="mt-3 text-[15px] text-white/90">Talk to us about a produce or equipment partnership.</p>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-3">
              <a href={`mailto:${siteConfig.contact.email}?subject=MechAfrica%20Markets%20partnership`} className={limeButton}>Discuss a partnership <ArrowUpRight size={18} aria-hidden="true" /></a>
              <Link href="/markets" className="inline-flex min-h-12 items-center gap-3 rounded-full px-2 text-sm font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-white">Explore Markets <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </Container>
        </SlantedBand>
      </section>
    </>
  );
}
