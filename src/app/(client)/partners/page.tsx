import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Factory, Tractor } from "lucide-react";
import { founder, partners, siteConfig } from "@/content/site-config";
import { FadeIn } from "@/components/marketing/motion/FadeIn";

export const metadata: Metadata = {
  title: "Our partners",
  description: "The organisations supporting MechAfrica, and the produce buyers and equipment suppliers joining our Markets network.",
  alternates: { canonical: "/partners" },
};

export default function PartnersPage() {
  return (
    <>
      <section className="bg-[#f4f3e9] px-5 py-16 sm:px-8 sm:pt-28 md:pb-24">
        <FadeIn className="mx-auto max-w-[1200px]">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-primary/65">Better, together</p>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight text-primary md:text-6xl">Strong partnerships.<br />More possibilities.</h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-primary/75">Connecting the people who grow, the businesses that buy, and the tools that move agriculture forward.</p>
        </FadeIn>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/60">Our foundation</p><h2 className="mt-4 font-serif text-3xl font-bold text-primary">Built by MechLink.<br />Backed by partners.</h2><p className="mt-5 text-sm leading-relaxed text-primary/75">MechAfrica scaled through SAMA, led by Agrinvest with funding from AGRA.</p></div>
          <FadeIn className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <a href={founder.url} target="_blank" rel="noopener noreferrer" className="flex min-h-36 flex-col items-center justify-center gap-4 rounded-2xl border p-5 hover:bg-accent/40"><Image src={founder.image} alt={founder.name} width={150} height={65} className="h-14 w-full object-contain" /><span className="text-center text-[10px] font-semibold text-primary/70">Founder & developer</span></a>
            {partners.map(partner => <div key={partner.name} className="flex min-h-36 flex-col items-center justify-center gap-4 rounded-2xl border p-5"><Image src={partner.image} alt={partner.name} width={150} height={65} className="h-14 w-full object-contain" /><span className="text-center text-[10px] font-semibold text-primary/70">{partner.name}</span></div>)}
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#f5f4ec] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-[1200px]"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/60">Introducing the Markets network</p><h2 className="mt-4 font-serif text-3xl font-bold text-primary md:text-4xl">New connections. Shared opportunity.</h2>
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            <FadeIn className="overflow-hidden rounded-[24px] bg-white"><div className="relative h-64"><Image src="/images/marketing/markets-produce.webp" alt="Illustrative scene of produce verification at a farm collection point" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-[60%_center]" /></div><div className="p-7"><Factory size={25} className="text-primary" aria-hidden="true" /><h3 className="mt-4 font-serif text-2xl font-bold text-primary">Produce buyers & processors</h3><p className="mt-3 max-w-md text-sm leading-relaxed text-primary/75">Receive verified produce opportunities matched to your crop needs. Coordinate with MechAfrica sales agents.</p><p className="mt-5 text-xs text-primary/60">Buyer onboarding is managed by MechAfrica. The directory stays private.</p></div></FadeIn>
            <FadeIn delay={0.08} className="overflow-hidden rounded-[24px] bg-white"><div className="relative h-64"><Image src="/images/marketing/markets-equipment.webp" alt="Illustrative agricultural equipment sourcing scene" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" /></div><div className="p-7"><Tractor size={25} className="text-primary" aria-hidden="true" /><h3 className="mt-4 font-serif text-2xl font-bold text-primary">Equipment suppliers</h3><p className="mt-3 max-w-md text-sm leading-relaxed text-primary/75">Connect tractors and agricultural drones with the service providers who need them, through agent-coordinated requests.</p><p className="mt-5 text-xs text-primary/60">Product options, availability and terms are confirmed per request.</p></div></FadeIn>
          </div>
        </div>
      </section>
      <section className="bg-primary px-5 py-14 text-white sm:px-8 md:py-20"><div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-7 md:flex-row md:items-center"><div><h2 className="font-serif text-3xl font-bold">Let’s grow the network.</h2><p className="mt-3 text-sm text-white/75">Talk to us about a produce or equipment partnership.</p></div><div className="flex flex-wrap gap-4"><a href={`mailto:${siteConfig.contact.email}?subject=MechAfrica%20Markets%20partnership`} className="inline-flex min-h-12 items-center gap-4 rounded-full bg-[#a7ec33] px-6 text-sm font-semibold text-primary">Discuss a partnership <ArrowUpRight size={18} aria-hidden="true" /></a><Link href="/markets" className="inline-flex min-h-12 items-center gap-3 px-2 text-sm font-semibold text-white">Explore Markets <ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></section>
    </>
  );
}
