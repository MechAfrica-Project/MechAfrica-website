import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { IMAGES } from "@/lib/images";
import { Container } from "@/components/site/Container";
import { Cutout } from "@/components/marketing/motion/Cutout";
import { FadeIn } from "@/components/marketing/motion/FadeIn";
import { MarketJourney } from "@/components/marketing/MarketJourney";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { SlantedBackground } from "@/components/marketing/SlantedBackground";
import { SlantedBand } from "@/components/marketing/SlantedBand";

export const metadata: Metadata = {
  title: "Markets",
  description: "Sell farm produce and source tractors and agricultural drones through MechAfrica Markets, with support from a dedicated sales agent.",
  alternates: { canonical: "/markets" },
};

const email = (subject: string) => `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}`;

const faqs = [
  { question: "Who is Markets for?", answer: "Farmers looking to sell produce and agricultural service providers looking to buy equipment. Markets is rolling out in phases; contact our team about availability." },
  { question: "Do farmers contact factories directly?", answer: "A MechAfrica sales agent verifies the request and coordinates offers from eligible buyers. The buyer directory is private; participating buyers receive opportunities matched to their needs." },
  { question: "Does a request confirm a sale or purchase?", answer: "No. A produce request starts verification and buyer matching. An equipment request starts a quote. Price, quantity, availability and transaction terms must be agreed before proceeding." },
  { question: "How do I access Markets?", answer: "Markets is being introduced through the Farmer and Service Provider apps. Contact the team to check access in your area. USSD support for Markets has not yet been announced." },
];

const focusRing = "outline-none focus-visible:outline-2 focus-visible:outline-offset-4";
const limeButton = `inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[#a7ec33] px-6 text-sm font-semibold text-primary transition-colors hover:bg-[#b8f24e] ${focusRing} focus-visible:outline-white`;
const greenButton = `inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-[#004c33] ${focusRing} focus-visible:outline-primary`;

function Checklist({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2.5"><Check size={18} className="shrink-0" aria-hidden="true" />{item}</li>
      ))}
    </ul>
  );
}

export default function MarketsPage() {
  return (
    <>
      {/* The farmer spans the hero and the selling band, so both share one clipped wrapper. */}
      <div className="relative isolate overflow-hidden bg-white">
        <div
          className="absolute inset-x-0 top-0 h-[148px] md:h-[250px] lg:h-[330px]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 7vw))" }}
        >
          <Image src={IMAGES.marketing.marketsField} alt="" fill priority sizes="100vw" className="object-cover object-[50%_35%]" />
        </div>

        <section className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[calc(6vw+230px)] bg-[#a7ec33] md:h-[calc(6vw+150px)] lg:h-[calc(6vw+175px)]"
            style={{ clipPath: "polygon(0 9vw, 100% 0, 100% 100%, 0 100%)" }}
          />
          <Container className="relative z-30 max-w-[1200px] pb-[calc(6vw+310px)] pt-[152px] md:pb-[calc(6vw+160px)] md:pt-[222px] lg:pb-[calc(6vw+130px)] lg:pt-[278px]">
            <FadeIn className="md:max-w-[52%] lg:max-w-[540px]">
              <p className="text-sm font-semibold text-primary">Introducing Markets</p>
              <h1 className="mt-3 font-serif text-[31px] font-light leading-[1.18] tracking-tight text-primary md:text-[36px] lg:text-[50px]">
                Your harvest.<br />Your next machine.<br /><strong className="font-extrabold">New possibilities.</strong>
              </h1>
              <p className="mt-5 max-w-[26rem] text-[15px] leading-relaxed text-primary/85 lg:text-lg">Connect your produce to buyers and your business to equipment. With a sales agent by your side.</p>
              <div className="mt-7 flex flex-wrap gap-2 max-lg:[&_a]:gap-2 max-lg:[&_a]:px-4 max-lg:[&_a]:text-[13px] lg:gap-3">
                <a href="#sell" className={greenButton}>Sell produce <ArrowDown size={16} aria-hidden="true" /></a>
                <a href="#buy" className={`inline-flex min-h-12 items-center gap-3 rounded-full border border-primary/35 bg-white px-6 text-sm font-semibold text-primary transition-colors hover:bg-accent ${focusRing} focus-visible:outline-primary`}>Buy equipment <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
              <p className="mt-5 text-[13px] text-primary/75">Rolling out in phases. Ask us about access in your area.</p>
            </FadeIn>
          </Container>
        </section>

        <section id="sell" aria-labelledby="sell-heading" className="relative isolate -mt-[6vw] text-white">
          <SlantedBackground high="left" className="bg-primary" />
          <Cutout
            src={IMAGES.marketing.marketsFarmer}
            alt="Smiling farmer holding a basket of fresh maize"
            sizes="(min-width: 1280px) 570px, (min-width: 1024px) 530px, (min-width: 768px) 380px, 290px"
            priority
            from={90}
            drift={20}
            className="absolute bottom-[calc(100%-130px)] left-1/2 z-10 w-[290px] -translate-x-1/2 md:bottom-[calc(100%-190px)] md:left-auto md:right-[3%] md:w-[380px] md:translate-x-0 lg:bottom-[calc(100%-225px)] lg:right-[2%] lg:w-[530px] xl:right-[4%] xl:w-[570px]"
          />
          {/* The darker slab passes in front of the farmer, which gives the cut-out its slanted base. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 top-[70px] z-20 bg-[#00492f] md:top-[110px] lg:top-[125px]"
            style={{ clipPath: "polygon(0 6vw, 100% 0, 100% 100%, 0 100%)" }}
          />
          <Container className="relative z-30 grid max-w-[1200px] gap-8 pb-[calc(6vw+3rem)] pt-[144px] md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:pt-[210px] lg:pb-[calc(6vw+4rem)] lg:pt-[248px]">
            <FadeIn>
              <p className="text-sm font-semibold text-[#a7ec33]">For farmers</p>
              <h2 id="sell-heading" className="mt-3 font-serif text-balance text-[28px] font-bold leading-tight md:text-[32px] lg:text-[38px] xl:text-[44px]">A buyer for your harvest.</h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/90 lg:text-lg">Tell us what’s ready. Your sales agent checks the details and connects your request with suitable produce buyers.</p>
            </FadeIn>
            <FadeIn delay={0.08} className="md:pt-8">
              <Checklist items={["Crop & quantity", "Location", "Availability"]} className="space-y-3 text-base font-medium [&_svg]:text-[#a7ec33]" />
              <a href={email("Markets: I want to sell produce")} className={`mt-7 ${limeButton}`}>Ask about selling <ArrowUpRight size={18} aria-hidden="true" /></a>
            </FadeIn>
          </Container>
        </section>
      </div>

      <section id="buy" aria-labelledby="buy-heading" className="relative isolate -mt-[6vw] overflow-hidden">
        <SlantedBackground high="left" className="bg-white" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[calc(6vw+150px)] bg-[#a7ec33] md:h-[calc(6vw+170px)] lg:h-[calc(6vw+215px)]"
          style={{ clipPath: "polygon(0 0, 100% 9vw, 100% 100%, 0 100%)" }}
        />

        <Container className="relative z-10 grid max-w-[1200px] pb-[calc(6vw+1.5rem)] pt-[calc(6vw+3rem)] md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-10 md:pt-[calc(6vw+1rem)] lg:gap-14">
          <div className="relative order-2 mt-14 h-[350px] md:order-1 md:mt-0 md:h-[470px] lg:h-[660px]">
            <Cutout
              src={IMAGES.marketing.marketsDrone}
              alt="Agricultural spraying drone in flight"
              sizes="(min-width: 1024px) 490px, (min-width: 768px) 320px, 250px"
              from={60}
              drift={70}
              rise={16}
              tilt={-1.2}
              className="absolute right-0 top-0 z-10 w-[250px] md:right-0 md:w-[320px] lg:right-6 lg:-top-3 lg:w-[490px]"
            />
            <Cutout
              src={IMAGES.marketing.marketsTractor}
              alt="Orange tractor"
              sizes="(min-width: 1024px) 480px, (min-width: 768px) 340px, 272px"
              from={-90}
              drift={20}
              className="absolute bottom-4 -left-5 w-[272px] md:-left-10 md:bottom-8 md:w-[340px] lg:-left-20 lg:bottom-10 lg:w-[480px]"
            />
          </div>
          <FadeIn className="order-1 md:order-2 md:pb-40 lg:pb-44 xl:pb-32">
            <p className="text-sm font-semibold text-primary">For service providers</p>
            <h2 id="buy-heading" className="mt-3 font-serif text-[28px] font-bold leading-tight text-primary md:text-[32px] lg:text-[38px] xl:text-[44px]">Your next machine, sourced.</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-primary/85 lg:text-lg">Looking for a tractor or drone? A sales agent works with equipment suppliers to confirm your options and quote.</p>
            <Checklist items={["Tractors", "Agricultural drones", "Supplier quotes"]} className="mt-6 space-y-3 text-base font-medium text-primary" />
            <a href={email("Markets: Equipment quote inquiry")} className={`mt-7 ${greenButton}`}>Ask about equipment <ArrowUpRight size={18} aria-hidden="true" /></a>
            <p className="mt-5 text-[13px] text-primary/75">Illustrative equipment. Options confirmed by your agent.</p>
          </FadeIn>
        </Container>
      </section>

      <MarketJourney />

      <section aria-labelledby="support-heading" className="relative isolate -mt-[6vw] text-primary">
        <SlantedBackground high="right" className="bg-[#a7ec33]" />
        <Container className="relative max-w-[1200px] md:min-h-[480px] lg:min-h-[640px]">
          <Cutout
            src={IMAGES.marketing.marketsAgent}
            alt="Smiling MechAfrica sales agent holding a tablet"
            sizes="(min-width: 1280px) 520px, (min-width: 1024px) 450px, (min-width: 768px) 340px, 270px"
            from={-80}
            drift={20}
            className="absolute -bottom-3 left-1/2 z-10 w-[270px] -translate-x-1/2 md:-left-2 md:w-[340px] md:translate-x-0 lg:left-0 lg:w-[450px] xl:left-4 xl:w-[520px]"
          />
          <FadeIn className="relative z-10 pb-[calc(6vw+390px)] pt-[calc(6vw+2.5rem)] md:ml-auto md:w-[52%] md:pb-[calc(6vw+3rem)] md:pt-[calc(6vw+3rem)] lg:w-[49%] lg:pt-[calc(6vw+3.5rem)]">
            <h2 id="support-heading" className="font-serif text-balance text-[28px] font-bold leading-tight md:text-[32px] lg:text-[38px] xl:text-[44px]">Make your next move with support.</h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed lg:text-lg">MechAfrica-appointed sales agents coordinate produce sales and equipment sourcing. They help you understand the offer before you agree.</p>
            <dl className="mt-7 grid gap-6 border-t border-primary/35 pt-6 sm:grid-cols-2">
              <div><dt className="font-semibold">Produce buyers</dt><dd className="mt-1.5 text-sm leading-relaxed">Processors and factories matched to the crops they need.</dd></div>
              <div><dt className="font-semibold">Equipment suppliers</dt><dd className="mt-1.5 text-sm leading-relaxed">Specialist suppliers supporting your machinery needs.</dd></div>
            </dl>
            <Link href="/partners" className={`mt-7 ${greenButton}`}>Meet our partner network <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </FadeIn>
        </Container>
      </section>

      <section aria-labelledby="faq-heading" className="relative isolate -mt-[6vw] pb-16 pt-[calc(6vw+2.5rem)] md:pb-20 md:pt-[calc(6vw+3.5rem)]">
        <SlantedBackground high="left" className="bg-white" />
        <Container className="relative grid max-w-[1200px] gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 id="faq-heading" className="font-serif text-[28px] font-bold text-primary md:text-4xl">Before you begin.</h2>
          <FaqAccordion items={faqs} />
        </Container>
      </section>

      <section aria-labelledby="contact-heading" className="bg-white">
        <SlantedBand>
          <Container className="flex max-w-[1200px] flex-col justify-between gap-6 text-white md:flex-row md:items-center">
            <div>
              <h2 id="contact-heading" className="font-serif text-[28px] font-bold leading-tight md:text-4xl">Let’s find your next opportunity.</h2>
              <p className="mt-3 text-[15px] text-white/90">Talk to the Markets team about getting started.</p>
            </div>
            <a href={email("MechAfrica Markets inquiry")} className={`shrink-0 ${limeButton}`}>Talk to our team <ArrowUpRight size={18} aria-hidden="true" /></a>
          </Container>
        </SlantedBand>
      </section>
    </>
  );
}
