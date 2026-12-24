import type { Metadata } from "next";
import { ArrowRight, Check, Globe, ShieldCheck, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { founder, partners } from "@/content/site-config";
import { getHeadlineCounts } from "@/lib/metrics";
import { IMAGES } from "@/lib/image";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { PageHero } from "@/components/marketing/PageHero";
import { TiltedCallout } from "@/components/marketing/TiltedCallout";
import { SlantedSection } from "@/components/marketing/SlantedSection";
import { limeButton, sectionHeading, slantedPhotoBase } from "@/components/marketing/styles";
import { Cutout } from "@/components/marketing/motion/Cutout";
import { FadeIn } from "@/components/marketing/motion/FadeIn";
import { StaggerReveal } from "@/components/marketing/motion/StaggerReveal";

export const metadata: Metadata = {
  title: "About | MechAfrica",
  description:
    "Learn about MechAfrica — a Ghana-first agricultural services network connecting farmers, service providers, and field agents through apps and USSD.",
};

export default async function AboutPage() {
  const { farmers } = await getHeadlineCounts();

  return (
    <>
      <PageHero
        heroImage={IMAGES.marketing.onboarding}
        heroAlt="Field onboarding and support in a farming community"
        heroPosition="50% 32%"
        className="pb-6 md:pb-8"
        heading="Building agricultural service infrastructure that works in the real world"
        description="MechAfrica connects farmers to services in Ghana. Markets adds produce sales and equipment sourcing, supported by appointed sales agents."
      />

      <section className="bg-white pb-[calc(6vw+3rem)] pt-10 md:pb-[calc(6vw+4.5rem)] md:pt-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <h2 className={cn(sectionHeading, "text-primary")}>
                Built to expand access and reliability
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-primary/85 lg:text-lg">
                MechAfrica was built by MechLink Limited, with support from leading partners
                in agricultural innovation.
              </p>
            </div>

            <StaggerReveal className="grid gap-4 lg:col-span-7 sm:grid-cols-2">
              {[
                {
                  title: "Ghana focus, built to scale",
                  description:
                    "Focused on Ghana today, designed to scale to additional markets over time.",
                  icon: Globe,
                },
                {
                  title: "Operational clarity builds trust",
                  description:
                    "Clear steps from request to completion make delivery more reliable over time.",
                  icon: ShieldCheck,
                },
                {
                  title: "Role-based journeys",
                  description:
                    "Built for farmers, service providers, and field agents — each with the right tools.",
                  icon: Users,
                },
                {
                  title: "Inclusive by design",
                  description:
                    "USSD and offline-first workflows keep participation possible without perfect connectivity.",
                  icon: ShieldCheck,
                },
              ].map((c) => (
                <div key={c.title} className="rounded-2xl bg-accent p-5 sm:p-6">
                  <div className="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-primary text-white">
                    <c.icon className="size-5" aria-hidden="true" />
                  </div>
                  <div className="font-serif text-base font-bold text-primary">{c.title}</div>
                  <p className="mt-2 text-sm leading-relaxed text-primary/80">{c.description}</p>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </Container>
      </section>

      <SlantedSection high="right" background="bg-[#f8f7f1]">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <h2 className={cn(sectionHeading, "text-primary")}>
                Make services easier to access, manage, and scale
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-primary/85 lg:text-lg">
                We build practical tools that reduce friction from request to delivery to
                support.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <div className="grid gap-6 sm:grid-cols-2">
                {[
                  {
                    label: "Mission",
                    text: "Help farmers access timely services and help providers deliver efficiently — even with unreliable connectivity.",
                  },
                  {
                    label: "Vision",
                    text: "A stronger, more inclusive agricultural services network across Africa.",
                  },
                  {
                    label: "Approach",
                    text: "Role-based apps, USSD access, offline-first workflows, and field support.",
                  },
                  {
                    label: "Focus",
                    text: "Operational clarity grounded in the realities of rural service delivery.",
                  },
                ].map((b) => (
                  <div key={b.label}>
                    <div className="font-serif text-lg font-bold text-primary">
                      {b.label}
                    </div>
                    <div className="mt-2 text-sm leading-relaxed text-primary/80">{b.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </SlantedSection>

      <SlantedSection high="left" background="bg-white">
        <Container>
          <div className="max-w-2xl">
            <h2 className={cn(sectionHeading, "text-primary")}>
              More connections. One network.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-primary/85 lg:text-lg">
              A coordinated approach to requesting, delivering, and supporting farm services.
            </p>
          </div>

          <StaggerReveal stagger={0.12} className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Farmers",
                description: "Request services and track updates via app or USSD.",
                href: "/solutions/farmers",
                image: IMAGES.marketing.farmers,
                imageAlt: "Farmer checking service updates on his phones in the field",
              },
              {
                title: "Service providers",
                description: "Receive requests, schedule jobs, and manage teams and assets.",
                href: "/solutions/service-providers",
                image: IMAGES.marketing.providers,
                imageAlt: "Service provider team observing a tractor at work",
              },
              {
                title: "Agents",
                description:
                  "Field agents support services. Sales agents coordinate produce sales and equipment sourcing.",
                href: "/solutions/agents",
                image: IMAGES.marketing.agents,
                imageAlt: "Field agent coordinating with farmers in a rural community",
              },
            ].map((x) => (
              <div
                key={x.title}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white p-6"
              >
                <div className={cn("relative -mx-6 -mt-6 mb-4 h-44 overflow-hidden", slantedPhotoBase)}>
                  <Image
                    src={x.image}
                    alt={x.imageAlt}
                    fill
                    sizes="(min-width: 640px) 384px, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="font-serif text-lg font-bold text-primary">{x.title}</div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-primary/80">
                  {x.description}
                </p>
                <Link
                  href={x.href}
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary"
                >
                  Learn more <ArrowRight className="size-4" />
                </Link>
              </div>
            ))}
          </StaggerReveal>
        </Container>
      </SlantedSection>

      <SlantedSection high="right" background="bg-primary" className="text-white">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-[calc(6vw+130px)] bg-[#00492f] md:h-[calc(6vw+170px)]"
          style={{ clipPath: "polygon(0 0, 100% 6vw, 100% 100%, 0 100%)" }}
        />
        <Cutout
          src={IMAGES.marketing.cutoutUssdPhone}
          alt="Hands dialling *928*123# on a basic keypad phone"
          sizes="(min-width: 1280px) 800px, (min-width: 1024px) 660px, (min-width: 768px) 500px, 460px"
          from={-70}
          drift={24}
          className="absolute -bottom-3 -left-[70px] w-[460px] md:-left-[90px] md:w-[500px] lg:-left-[70px] lg:w-[660px] xl:-left-[20px] xl:w-[800px]"
        />
        <Container className="relative pb-[245px] md:pb-0 lg:min-h-[330px]">
          <FadeIn className="md:ml-auto md:w-[50%] lg:w-[44%]">
            <h2 className={sectionHeading}>Access that works beyond smartphones</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/90 lg:text-lg">
              Agricultural service delivery can&rsquo;t depend on perfect connectivity.
              MechAfrica supports app and USSD access for the field.
            </p>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-white/90">
              {[
                "USSD gives farmers access without a smartphone.",
                "Offline-first workflows support work when the network drops.",
                "Status updates reduce confusion and missed windows.",
                "Field agents support services; sales agents support Markets.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-5 shrink-0 text-[#a7ec33]" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <Link href="/download" className={`mt-7 ${limeButton}`}>Download & access</Link>
          </FadeIn>
        </Container>
      </SlantedSection>

      <SlantedSection high="left" background="bg-white">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <h2 className={cn(sectionHeading, "text-primary")}>
              Built by MechLink. Backed by partners.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-primary/85 lg:text-lg">
              MechLink Limited founded and develops MechAfrica, which scaled through the SAMA
              project — Strengthened Access to Mechanization for Agribusiness — led by Agrinvest
              with funding from AGRA, reaching {farmers} farmers across 9 regions of Ghana.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center gap-8 md:gap-12">
            <div className="flex flex-col items-center gap-2">
              <a
                href={founder.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${founder.name}`}
                className="transition-opacity hover:opacity-80"
              >
                <Image
                  src={founder.image}
                  alt={founder.name}
                  width={220}
                  height={70}
                  className="h-auto w-[140px] object-contain md:w-[220px]"
                />
              </a>
              <span className="text-xs font-semibold text-primary/75 md:text-sm">
                {founder.note}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16">
              {partners.map((p) => (
                <div key={p.name} className="flex flex-col items-center gap-2">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={185}
                    height={70}
                    className="h-auto w-[100px] object-contain md:w-[150px]"
                  />
                  <span className="text-xs font-semibold text-primary/75 md:text-sm">
                    {p.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </SlantedSection>

      <TiltedCallout
        heading="What’s next"
        description="Markets is opening new routes for produce sales and equipment sourcing. Explore the first two journeys."
        primaryCta={{ label: "Explore Markets", href: "/markets" }}
        secondaryCta={{ label: "See impact themes", href: "/impact" }}
      />
    </>
  );
}
