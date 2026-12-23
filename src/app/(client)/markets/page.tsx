import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Headset, ShieldCheck, Sprout, Tractor } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { FadeIn } from "@/components/marketing/motion/FadeIn";
import { MarketJourney } from "@/components/marketing/MarketJourney";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";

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

export default function MarketsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#f4f3e9]">
        <div className="mx-auto grid max-w-[1440px] lg:min-h-[620px] lg:grid-cols-[0.95fr_1.05fr]">
          <FadeIn className="relative z-10 flex flex-col justify-center px-6 pb-12 pt-16 sm:px-10 sm:pb-16 sm:pt-28 lg:pl-16 lg:pr-10">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary"><span className="size-2 rounded-full bg-primary" /> Introducing Markets</p>
            <h1 className="mt-6 font-serif text-[30px] font-bold leading-[1.15] tracking-[-0.045em] text-primary sm:text-[48px] xl:text-[54px]">Your harvest.<br />Your next machine.<br /><span className="text-[#74814c]">New possibilities.</span></h1>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary/75 sm:text-base">Connect your produce to buyers and your business to equipment. With a sales agent by your side.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#sell" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-white hover:bg-[#004c33] sm:px-6 sm:text-sm">Sell produce <ArrowDown size={16} aria-hidden="true" /></a>
              <a href="#buy" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary/30 px-4 text-xs font-semibold text-primary hover:bg-white sm:px-6 sm:text-sm">Buy equipment <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <p className="mt-6 text-xs text-primary/60">Rolling out in phases. Ask us about access in your area.</p>
          </FadeIn>
          <div className="relative min-h-[390px] sm:min-h-[460px] lg:min-h-full">
            <Image src="/images/marketing/markets-produce.webp" alt="Illustrative scene of a Ghanaian farmer and sales agent inspecting maize beside grain sacks" fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-[65%_center]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#003b27]/50 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-6 right-6 flex items-center gap-4 rounded-2xl border border-white/35 bg-white/95 p-4 shadow-lg sm:left-8 sm:right-8 sm:p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#a7ec33] text-primary"><Headset size={23} aria-hidden="true" /></span>
              <div><p className="text-sm font-semibold text-primary">Real people. Clear next steps.</p><p className="mt-1 text-xs text-primary/65">Agent support from request to agreement.</p></div>
              <ShieldCheck className="ml-auto hidden text-primary sm:block" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-6 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24">
        <FadeIn className="scroll-mt-8 rounded-[28px] bg-[#eef2e8] p-7 sm:p-9">
          <div id="sell" className="scroll-mt-8" />
          <div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/65">01 / For farmers</span><Sprout className="text-primary" size={28} aria-hidden="true" /></div>
          <h2 className="mt-7 font-serif text-3xl font-bold text-primary">A buyer for your harvest.</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary/75">Tell us what’s ready. Your sales agent checks the details and connects your request with suitable produce buyers.</p>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-primary">{["Crop & quantity", "Location", "Availability"].map(item => <li key={item} className="flex items-center gap-1.5"><Check size={14} aria-hidden="true" />{item}</li>)}</ul>
          <a href={email("Markets: I want to sell produce")} className="mt-8 inline-flex min-h-11 items-center gap-5 text-sm font-semibold text-primary underline-offset-4 hover:underline">Ask about selling <ArrowUpRight size={18} aria-hidden="true" /></a>
        </FadeIn>
        <FadeIn delay={0.08} className="scroll-mt-8 rounded-[28px] bg-[#f6f0df] p-7 sm:p-9">
          <div id="buy" className="scroll-mt-8" />
          <div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary/65">02 / For service providers</span><Tractor className="text-primary" size={28} aria-hidden="true" /></div>
          <h2 className="mt-7 font-serif text-3xl font-bold text-primary">Your next machine, sourced.</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary/75">Looking for a tractor or drone? A sales agent works with equipment suppliers to confirm your options and quote.</p>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-primary">{["Tractors", "Agricultural drones", "Supplier quotes"].map(item => <li key={item} className="flex items-center gap-1.5"><Check size={14} aria-hidden="true" />{item}</li>)}</ul>
          <a href={email("Markets: Equipment quote inquiry")} className="mt-8 inline-flex min-h-11 items-center gap-5 text-sm font-semibold text-primary underline-offset-4 hover:underline">Ask about equipment <ArrowUpRight size={18} aria-hidden="true" /></a>
        </FadeIn>
      </section>

      <MarketJourney />

      <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-16">
        <FadeIn className="relative min-h-[350px] overflow-hidden rounded-[28px] sm:min-h-[440px]">
          <Image src="/images/marketing/markets-equipment.webp" alt="Illustrative tractor and agricultural drone at an equipment demonstration yard in Ghana" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          <p className="absolute bottom-5 left-5 rounded-full bg-white/95 px-3 py-2 text-[10px] font-medium text-primary">Illustrative equipment · Options confirmed by your agent</p>
        </FadeIn>
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/60">Built around your business</p>
          <h2 className="mt-4 max-w-md font-serif text-3xl font-bold leading-tight text-primary md:text-4xl">Make your next move<br />with support.</h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-primary/75">MechAfrica-appointed sales agents coordinate produce sales and equipment sourcing. They help you understand the offer before you agree.</p>
          <div className="mt-7 grid gap-4 border-t border-primary/15 pt-6 sm:grid-cols-2"><div><p className="text-sm font-semibold text-primary">Produce buyers</p><p className="mt-2 text-xs leading-relaxed text-primary/65">Processors and factories matched to the crops they need.</p></div><div><p className="text-sm font-semibold text-primary">Equipment suppliers</p><p className="mt-2 text-xs leading-relaxed text-primary/65">Specialist suppliers supporting your machinery needs.</p></div></div>
          <Link href="/partners" className="mt-7 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-primary">Meet our partner network <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </FadeIn>
      </section>

      <section className="bg-[#f5f4ec] px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.7fr_1.3fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/60">A few useful answers</p><h2 className="mt-4 font-serif text-3xl font-bold text-primary">Before you begin.</h2></div><FaqAccordion items={faqs} /></div>
      </section>
      <section className="bg-primary px-5 py-14 text-white sm:px-8 md:py-20"><div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-7 md:flex-row md:items-center"><div><h2 className="font-serif text-3xl font-bold md:text-4xl">Let’s find your next opportunity.</h2><p className="mt-3 text-sm text-white/75">Talk to the Markets team about getting started.</p></div><a href={email("MechAfrica Markets inquiry")} className="inline-flex min-h-12 w-fit shrink-0 items-center gap-5 rounded-full bg-[#a7ec33] px-7 text-sm font-semibold text-primary hover:bg-[#b8f24e]">Talk to our team <ArrowUpRight size={18} aria-hidden="true" /></a></div></section>
    </>
  );
}
