import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { downloadScreenshots, siteConfig } from "@/content/site-config";
import { IMAGES } from "@/lib/image";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { AppStoreButtons } from "@/components/site/AppStoreButtons";
import { UssdButton } from "@/components/site/UssdButton";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/marketing/PageHero";
import { Cutout } from "@/components/marketing/motion/Cutout";
import { SlantedSection } from "@/components/marketing/SlantedSection";
import { sectionHeading } from "@/components/marketing/styles";
import { ScreenshotCarousel } from "@/components/marketing/ScreenshotCarousel";

export const metadata: Metadata = {
  title: "Download / Access | MechAfrica",
  description:
    `Download the MechAfrica apps for farmers and service providers — or dial ${siteConfig.ussd.code} for farmer access via USSD.`,
};

export default function DownloadPage() {
  return (
    <>
      <PageHero
        heroImage={IMAGES.marketing.ussd}
        heroAlt="A farmer dialing USSD on a basic phone in the field"
        heroPosition="50% 55%"
        className="pb-[340px] md:pb-10 lg:pb-14"
        figure={
          <>
            <Cutout
              src={IMAGES.marketing.providersApp}
              alt="MechAfrica Provider App on a phone"
              sizes="(min-width: 1280px) 330px, (min-width: 1024px) 270px, 190px"
              priority
              from={120}
              drift={50}
              rise={14}
              tilt={1}
              className="absolute bottom-6 right-[6%] w-[185px] drop-shadow-2xl md:bottom-auto md:right-[2%] md:top-[calc(170px+3vw)] md:w-[190px] lg:top-[calc(200px+3vw)] lg:w-[270px] xl:right-[7%] xl:w-[330px]"
            />
            <Cutout
              src={IMAGES.marketing.farmersApp}
              alt="MechAfrica Farmers App on a phone"
              sizes="(min-width: 1280px) 370px, (min-width: 1024px) 300px, 210px"
              priority
              from={80}
              drift={26}
              rise={9}
              tilt={-1}
              className="absolute bottom-16 left-[5%] w-[195px] drop-shadow-2xl md:bottom-auto md:left-auto md:right-[20%] md:top-[calc(90px+3vw)] md:w-[210px] lg:right-[21%] lg:top-[calc(100px+3vw)] lg:w-[300px] xl:right-[25%] xl:w-[370px]"
            />
          </>
        }
        heading="Download the apps. Or use USSD."
        description="Farmers request services through the app or USSD. Providers manage jobs in the Provider App. Markets access is rolling out in phases; sales agent accounts are managed by MechAfrica."
        cta={
          <>
            <Button asChild className="h-11 rounded-full bg-primary px-5 text-white hover:bg-primary/90">
              <Link href="#farmers">Farmers</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-full border-primary/30 px-5 text-primary hover:bg-primary/5"
            >
              <Link href="#providers">Service providers</Link>
            </Button>
            <UssdButton code={siteConfig.ussd.code} telHref={siteConfig.ussd.telHref} />
          </>
        }
      />

      <section className="bg-white pb-[calc(6vw+3rem)] pt-10 md:pb-[calc(6vw+4.5rem)]">
        <Container>
          <div className="grid gap-4 lg:grid-cols-3">
            <div id="farmers" className="scroll-mt-28 rounded-2xl bg-accent p-6">
              <div className="text-sm font-semibold text-primary/80">Farmers</div>
              <div className="mt-2 font-serif text-lg font-bold text-primary">App or USSD</div>
              <p className="mt-2 text-sm leading-relaxed text-primary/80">
                Use the Farmers App for the full experience. No smartphone? Dial USSD to request
                services.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <AppStoreButtons
                  playStoreHref={siteConfig.appLinks.farmer.playStore}
                  appStoreHref={siteConfig.appLinks.farmer.appStore}
                  className="justify-start"
                />
                <UssdButton code={siteConfig.ussd.code} telHref={siteConfig.ussd.telHref} />
                <Link
                  href="/solutions/farmers"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Learn more <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div id="providers" className="scroll-mt-28 rounded-2xl bg-accent p-6">
              <div className="text-sm font-semibold text-primary/80">
                Service providers
              </div>
              <div className="mt-2 font-serif text-lg font-bold text-primary">Provider App</div>
              <p className="mt-2 text-sm leading-relaxed text-primary/80">
                A dedicated app for receiving demand, scheduling work, assigning assets/teams, and
                tracking delivery.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <AppStoreButtons
                  playStoreHref={siteConfig.appLinks.provider.playStore}
                  appStoreHref={siteConfig.appLinks.provider.appStore}
                  className="justify-start"
                />
                <Link
                  href="/solutions/service-providers"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Learn more <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-accent p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm font-semibold text-primary/80">Agents</div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  Managed access
                </span>
              </div>
              <div className="mt-2 font-serif text-lg font-bold text-primary">Agents App</div>
              <p className="mt-2 text-sm leading-relaxed text-primary/80">
                Field agents coordinate services. Appointed sales agents support produce sales and equipment sourcing.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <Button asChild className="h-11 rounded-full bg-primary px-5 text-white hover:bg-primary/90">
                  <a href={siteConfig.appLinks.agents.contact}>Ask about agent access</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-full border-primary/30 px-5 text-primary hover:bg-primary/5"
                >
                  <Link href="/solutions/agents">Learn more</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <SlantedSection high="right" background="bg-[#fffbe2]" className="overflow-hidden" aria-labelledby="markets-heading">
        <Container className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 id="markets-heading" className={cn(sectionHeading, "text-primary")}>Markets is rolling out.</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-primary/85 lg:text-lg">Ask our team about produce sales and equipment sourcing in your area. Sales agent access is managed by MechAfrica.</p>
            <Link href="/markets" className="mt-5 inline-flex min-h-11 items-center gap-3 text-[15px] font-semibold text-primary underline-offset-4 hover:underline">Explore Markets <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <Cutout
            src={IMAGES.marketing.marketsDrone}
            alt="Agricultural spraying drone in flight"
            sizes="(min-width: 1024px) 440px, (min-width: 768px) 320px, 270px"
            from={90}
            drift={60}
            rise={14}
            tilt={-1.2}
            className="ml-auto w-[270px] md:w-[320px] lg:w-[440px]"
          />
        </Container>
      </SlantedSection>

      <SlantedSection high="left" background="bg-white" className="overflow-hidden pb-14 md:pb-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className={cn(sectionHeading, "text-primary")}>
              Preview key workflows
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-primary/85 lg:text-lg">
              A quick look at what farmers and providers can do in the apps.
            </p>
          </div>
          <div className="mt-10">
            <ScreenshotCarousel slides={downloadScreenshots} />
          </div>
        </Container>
      </SlantedSection>
    </>
  );
}
