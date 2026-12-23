import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { downloadScreenshots, siteConfig } from "@/content/site-config";
import { IMAGES } from "@/lib/image";
import { Container } from "@/components/site/Container";
import { AppStoreButtons } from "@/components/site/AppStoreButtons";
import { UssdButton } from "@/components/site/UssdButton";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/marketing/PageHero";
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

      <section className="bg-white py-12 sm:py-16 md:py-20">
        <Container>
          <div className="grid gap-4 lg:grid-cols-3">
            <div id="farmers" className="rounded-2xl bg-accent p-6">
              <div className="text-xs font-bold uppercase tracking-wide text-primary/70">Farmers</div>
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

            <div id="providers" className="rounded-2xl bg-accent p-6">
              <div className="text-xs font-bold uppercase tracking-wide text-primary/70">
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
                <div className="text-xs font-bold uppercase tracking-wide text-primary/70">Agents</div>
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

      <section className="bg-muted/60 py-12"><Container><div className="rounded-3xl bg-white p-7"><h2 className="font-serif text-2xl font-bold text-primary">Markets is rolling out.</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-primary/75">Ask our team about produce sales and equipment sourcing in your area. Sales agent access is managed by MechAfrica.</p><Link href="/markets" className="mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-primary">Explore Markets <ArrowRight size={16} /></Link></div></Container></section>

      <section className="bg-white py-12 sm:py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-serif text-2xl font-bold leading-tight text-primary sm:text-3xl md:text-4xl">
              Preview key workflows
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-primary/80 sm:text-base">
              A quick look at what farmers and providers can do in the apps.
            </p>
          </div>
          <div className="mt-10">
            <ScreenshotCarousel slides={downloadScreenshots} />
          </div>
        </Container>
      </section>
    </>
  );
}
