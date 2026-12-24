import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Bell,
  Compass,
  Layers3,
  MapPin,
  Phone,
  RefreshCcw,
  Route,
  ShieldCheck,
  Users,
} from "lucide-react";

import { siteConfig } from "@/content/site-config";
import { IMAGES } from "@/lib/image";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/marketing/PageHero";
import { TiltedCallout } from "@/components/marketing/TiltedCallout";
import { EcosystemDiagram } from "@/components/marketing/EcosystemDiagram";
import { Cutout } from "@/components/marketing/motion/Cutout";
import { FadeIn } from "@/components/marketing/motion/FadeIn";
import { StaggerReveal } from "@/components/marketing/motion/StaggerReveal";

import { MarketJourney } from "@/components/marketing/MarketJourney";
import { SlantedSection } from "@/components/marketing/SlantedSection";
import { sectionHeading, slantedPhotoBase } from "@/components/marketing/styles";

export const metadata: Metadata = {
  title: "How It Works | MechAfrica",
  description:
    "See how MechAfrica connects farmers, service providers, and field agents in Ghana — with mobile apps, offline-first workflows, and USSD access for farmers.",
};

const farmerFlow = [
  { title: "Request a service", text: "Choose a service, add farm details, and submit (app or USSD)." },
  { title: "Get matched and updated", text: "Get confirmations and status updates as work is scheduled." },
  { title: "Track and complete", text: "Follow progress to completion and confirm when the job is done." },
];

const providerFlow = [
  { title: "Receive demand", text: "See incoming requests by location and category." },
  { title: "Accept and schedule", text: "Confirm availability and plan routes and time windows." },
  { title: "Assign assets and teams", text: "Allocate equipment, operators, and time slots effectively." },
  { title: "Deliver and close out", text: "Track active work, share updates, and mark completion." },
];

const agentFlow = [
  { title: "Support services", text: "Field agents help with onboarding and service coordination." },
  { title: "Verify Market requests", text: "Sales agents check produce and equipment requirements." },
  { title: "Coordinate offers", text: "Sales agents work with buyers and suppliers on the next steps." },
];

const infrastructure = [
  { title: "Mobile apps", text: "Role-based app experiences for farmers and service providers.", icon: Layers3 },
  { title: "USSD access", text: `Farmers can request services via ${siteConfig.ussd.code} without a smartphone.`, icon: Phone },
  { title: "Offline-first sync", text: "Work in low-connectivity areas and sync when ready.", icon: RefreshCcw },
  { title: "Notifications", text: "Status updates keep demand and supply aligned.", icon: Bell },
  { title: "Location-aware operations", text: "Better routing and coordination across districts.", icon: MapPin },
  { title: "Trusted workflows", text: "Clear steps and accountability improve reliability over time.", icon: ShieldCheck },
  { title: "Routing and coordination", text: "Match demand to providers and track delivery end-to-end.", icon: Route },
  { title: "Agent support", text: "Field agents coordinate services. Sales agents support Market requests.", icon: Users },
  { title: "Field-ready design", text: "Practical UX built for on-the-ground realities.", icon: Compass },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        heroImage={IMAGES.marketing.tractorField}
        heroAlt="Tractor pulling a disc harrow across a field"
        heroPosition="50% 46%"
        className="pb-[calc(6vw+345px)] md:pb-[calc(6vw+4rem)] lg:pb-[calc(6vw+6rem)]"
        figure={
          <Cutout
            src={IMAGES.marketing.cutoutOperator}
            alt="Service provider in green overalls checking a job on his phone"
            sizes="(min-width: 1280px) 460px, (min-width: 1024px) 400px, (min-width: 768px) 300px, 240px"
            priority
            from={80}
            drift={18}
            className="absolute -bottom-3 left-1/2 w-[240px] -translate-x-1/2 md:left-auto md:right-[4%] md:w-[300px] md:translate-x-0 lg:right-[6%] lg:w-[400px] xl:right-[9%] xl:w-[460px]"
          />
        }
        heading="How MechAfrica works"
        description="Request farm services, sell produce or source equipment. Each journey connects you with the right people."
        cta={
          <>
            <Button asChild className="h-11 rounded-full bg-primary px-5 text-white hover:bg-primary/90">
              <Link href="/download">Download & access</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-full border-primary/30 px-5 text-primary hover:bg-primary/5"
            >
              <Link href="/contact">Partner or get support</Link>
            </Button>
          </>
        }
      />

      <SlantedSection high="right" background="bg-[#f8f7f1]">
        <Container>
          <div className="max-w-2xl">
            <h2 className={cn(sectionHeading, "text-primary")}>
              A connected network, not a single app
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-primary/85 lg:text-lg">
              Farmers request services and sell produce. Providers deliver jobs and source equipment. Agents help coordinate the next steps.
            </p>
          </div>
          <FadeIn className="mt-10">
            <EcosystemDiagram />
          </FadeIn>
        </Container>
      </SlantedSection>

      <SlantedSection high="left" background="bg-white">
        <Container>
          <div className="max-w-2xl">
            <h2 className={cn(sectionHeading, "text-primary")}>
              Clear steps for each audience
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-primary/85 lg:text-lg">
              Each role has a distinct journey — designed to reduce friction and improve
              delivery.
            </p>
          </div>

          <StaggerReveal stagger={0.12} className="mt-10 grid gap-6 lg:grid-cols-3">
            <div id="farmers" className="group overflow-hidden rounded-2xl bg-accent p-6">
              <div className={cn("relative -mx-6 -mt-6 mb-4 h-44 overflow-hidden", slantedPhotoBase)}>
                <Image
                  src={IMAGES.marketing.farmers}
                  alt="Farmer checking service updates on his phones in the field"
                  fill
                  sizes="(min-width: 1024px) 384px, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="font-serif text-lg font-bold text-primary">For farmers</div>
              <p className="mt-2 text-sm text-primary/80">
                Request → track → complete (via app or USSD)
              </p>
              <ol className="mt-5 space-y-3">
                {farmerFlow.map((s, idx) => (
                  <li key={s.title} className="flex items-start gap-3">
                    <div className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-primary">{s.title}</div>
                      <div className="text-sm text-primary/80">{s.text}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div id="providers" className="group overflow-hidden rounded-2xl bg-accent p-6">
              <div className={cn("relative -mx-6 -mt-6 mb-4 h-44 overflow-hidden", slantedPhotoBase)}>
                <Image
                  src={IMAGES.marketing.providers}
                  alt="Service provider team observing a tractor at work"
                  fill
                  sizes="(min-width: 1024px) 384px, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="font-serif text-lg font-bold text-primary">For providers</div>
              <p className="mt-2 text-sm text-primary/80">
                Receive demand → accept → assign assets → complete
              </p>
              <ol className="mt-5 space-y-3">
                {providerFlow.map((s, idx) => (
                  <li key={s.title} className="flex items-start gap-3">
                    <div className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-primary">{s.title}</div>
                      <div className="text-sm text-primary/80">{s.text}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div id="agents" className="group overflow-hidden rounded-2xl bg-accent p-6">
              <div className={cn("relative -mx-6 -mt-6 mb-4 h-44 overflow-hidden", slantedPhotoBase)}>
                <Image
                  src={IMAGES.marketing.agents}
                  alt="Field agent coordinating with farmers in a rural community"
                  fill
                  sizes="(min-width: 1024px) 384px, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-start justify-between gap-2">
                <div className="font-serif text-lg font-bold text-primary">For agents</div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  Managed access
                </span>
              </div>
              <p className="mt-2 text-sm text-primary/80">
                Field support and sales coordination
              </p>
              <ol className="mt-5 space-y-3">
                {agentFlow.map((s, idx) => (
                  <li key={s.title} className="flex items-start gap-3">
                    <div className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                      {idx + 1}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-primary">{s.title}</div>
                      <div className="text-sm text-primary/80">{s.text}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </StaggerReveal>
        </Container>
      </SlantedSection>

      <MarketJourney />

      <SlantedSection id="infrastructure" high="left" background="bg-[#f8f7f1]">
        <Container>
          <div className="max-w-2xl">
            <h2 className={cn(sectionHeading, "text-primary")}>
              Infrastructure that keeps delivery reliable
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-primary/85 lg:text-lg">
              Apps, USSD, offline-first design, and coordination workflows built for service
              delivery at scale.
            </p>
          </div>

          <StaggerReveal
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {infrastructure.map((x) => (
              <div key={x.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-primary text-white">
                  <x.icon className="size-5" aria-hidden="true" />
                </div>
                <div className="font-serif text-base font-bold text-primary">{x.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-primary/80">{x.text}</p>
              </div>
            ))}
          </StaggerReveal>
        </Container>
      </SlantedSection>

      <TiltedCallout
        heading="Ready to access MechAfrica?"
        description="Download the apps, or dial USSD for farmers without a smartphone."
        primaryCta={{ label: "Download & access", href: "/download" }}
        secondaryCta={{ label: `Dial ${siteConfig.ussd.code}`, href: siteConfig.ussd.telHref }}
      />
    </>
  );
}
