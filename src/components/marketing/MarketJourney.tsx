"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ClipboardList, Handshake, Leaf, ShieldCheck, Tractor, Users } from "lucide-react";

import { SlantedBackground } from "@/components/marketing/SlantedBackground";

const journeys = {
  sell: {
    audience: "For farmers", title: "From your harvest to the right buyer.",
    steps: [
      { icon: Leaf, title: "Share your produce", text: "Crop, quantity, location and availability." },
      { icon: ShieldCheck, title: "An agent verifies", text: "Your details are checked before matching." },
      { icon: Users, title: "Receive buyer offers", text: "Eligible processors receive your request." },
      { icon: Handshake, title: "Agree and complete", text: "Accept terms, then coordinate collection and payment." },
    ],
    label: "Produce request", product: "Maize", detail: "Quantity · Location · Ready date", status: "Agent verification",
  },
  buy: {
    audience: "For service providers", title: "The equipment you need. A clearer way to get it.",
    steps: [
      { icon: Tractor, title: "Find your equipment", text: "Explore tractors and agricultural drones." },
      { icon: ClipboardList, title: "Request a quote", text: "Share your requirements with a sales agent." },
      { icon: ShieldCheck, title: "Confirm the details", text: "Your agent checks supplier availability and terms." },
      { icon: Handshake, title: "Agree and complete", text: "Accept your quote and coordinate the next steps." },
    ],
    label: "Equipment request", product: "Agricultural drone", detail: "Specification · Location · Timing", status: "Supplier confirmation",
  },
};

export function MarketJourney() {
  const [selected, setSelected] = useState<"sell" | "buy">("sell");
  const reduceMotion = useReducedMotion();
  const journey = journeys[selected];

  return (
    <section className="relative isolate -mt-[6vw] overflow-hidden pb-[calc(6vw+4rem)] pt-[calc(6vw+2.5rem)] md:pb-[calc(6vw+7rem)] md:pt-[calc(6vw+3.5rem)]" aria-labelledby="journey-heading">
      <SlantedBackground high="right" className="bg-[#fffbe2]" />
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 id="journey-heading" className="font-serif text-[28px] font-bold leading-tight text-primary md:text-[32px] lg:text-[38px] xl:text-[44px]">Here’s how it works.</h2>
            <p className="mt-3 text-[15px] text-primary/85 lg:text-lg">There’s a person behind every request.</p>
          </div>
          <div className="flex w-fit rounded-full border border-primary/15 bg-white p-1" role="group" aria-label="Choose a Market journey">
            {(["sell", "buy"] as const).map((key) => (
              <button key={key} type="button" aria-pressed={selected === key} onClick={() => setSelected(key)}
                className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${selected === key ? "bg-primary text-white" : "text-primary hover:bg-accent"}`}>
                {key === "sell" ? "Sell produce" : "Buy equipment"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={selected} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }}>
                <h3 className="max-w-xl text-xl font-semibold leading-snug text-primary md:text-2xl">{journey.title}</h3>
                <ol className="mt-7 grid gap-5 sm:grid-cols-2">
                  {journey.steps.map((step, index) => (
                    <li key={step.title} className="flex gap-3 rounded-2xl bg-white p-5">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#a7ec33]/30 text-primary"><step.icon size={19} aria-hidden="true" /></span>
                      <div><h4 className="font-semibold text-primary">{index + 1}. {step.title}</h4><p className="mt-1.5 text-sm leading-relaxed text-primary/80">{step.text}</p></div>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative flex min-h-[380px] items-center justify-center px-5 sm:px-9">
            {/* Two slanted slabs behind the card. They run off the right edge of the screen on wide layouts. */}
            <div className="absolute inset-y-6 -left-4 -right-4 bg-[#003d24] sm:-left-6 sm:-right-6 lg:left-1/3 lg:-right-[50vw]" style={{ clipPath: "polygon(0 3rem, 100% 0, 100% 60%, 0 70%)" }} aria-hidden="true" />
            <div className="absolute inset-y-6 -left-4 -right-4 bg-primary sm:-left-6 sm:-right-6 lg:left-1/3 lg:-right-[50vw]" style={{ clipPath: "polygon(0 60%, 100% 44%, 100% 100%, 0 calc(100% - 3rem))" }} aria-hidden="true" />
            <div className="animate-hover-drift relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl [--hover-rise:8px]">
              <div className="flex items-center justify-between"><span className="text-xs font-medium text-primary/75">Example request</span><span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-primary">Markets</span></div>
              <div className="mt-5 flex items-center gap-3"><span className="flex size-12 items-center justify-center rounded-xl bg-[#f5f4ec] text-primary">{selected === "sell" ? <Leaf aria-hidden="true" /> : <Tractor aria-hidden="true" />}</span><div><p className="text-xs text-primary/75">{journey.label}</p><p className="mt-1 font-semibold text-primary">{journey.product}</p></div></div>
              <p className="mt-5 border-y border-primary/10 py-4 text-xs text-primary/75">{journey.detail}</p>
              <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-primary"><Check size={16} aria-hidden="true" /> Request received <ArrowRight size={14} className="ml-auto" aria-hidden="true" /></div>
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-accent p-3 text-xs font-semibold text-primary"><span className="size-2 rounded-full bg-primary motion-safe:animate-pulse" aria-hidden="true" />{journey.status}</div>
              <p className="mt-4 text-xs leading-relaxed text-primary/75">Your sales agent keeps the next steps clear.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
