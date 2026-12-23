import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sprout, Tractor } from "lucide-react";
import { FadeIn } from "@/components/marketing/motion/FadeIn";

export function MarketsTeaser() {
  return (
    <section className="bg-white px-5 py-14 sm:px-8 md:py-20">
      <FadeIn className="mx-auto grid max-w-[1140px] overflow-hidden rounded-[28px] bg-[#f3f3e8] md:grid-cols-2">
        <div className="relative min-h-[280px] md:min-h-[430px]">
          <Image src="/images/marketing/markets-produce.webp" alt="Illustration of a Ghanaian farmer and sales agent checking maize at a collection point" fill sizes="(min-width: 768px) 570px, 100vw" className="object-cover object-[65%_center]" />
          <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-primary">Introducing MechAfrica Markets</span>
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/65">Your next opportunity</p>
          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-primary lg:text-4xl">Beyond the harvest.<br />Into the market.</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary/75">Sell your produce. Source your next machine. A MechAfrica sales agent helps you move forward.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-primary"><span className="flex items-center gap-2"><Sprout size={16} aria-hidden="true" /> Produce sales</span><span className="flex items-center gap-2"><Tractor size={16} aria-hidden="true" /> Equipment sourcing</span></div>
          <Link href="/markets" className="mt-8 inline-flex min-h-12 w-fit items-center gap-6 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-[#004c33]">Explore Markets <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </FadeIn>
    </section>
  );
}
