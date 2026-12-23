"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ClipboardList, Handshake, Leaf, ShieldCheck, Tractor, Users } from "lucide-react";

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
    <section className="bg-[#f5f4ec] py-16 md:py-24" aria-labelledby="journey-heading">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">A person behind every request</p>
            <h2 id="journey-heading" className="mt-3 font-serif text-3xl font-bold text-primary md:text-4xl">Here’s how it works.</h2>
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
                      <div><span className="text-[10px] font-bold tracking-widest text-primary/60">0{index + 1}</span><h4 className="mt-1 text-sm font-semibold text-primary">{step.title}</h4><p className="mt-2 text-xs leading-relaxed text-primary/70">{step.text}</p></div>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-[28px] bg-[#004c33] p-6 sm:p-9">
            <div className="absolute -right-12 -top-12 size-64 rounded-full border border-white/10" aria-hidden="true" />
            <div className="absolute -bottom-32 -left-12 size-80 rounded-full border border-white/10" aria-hidden="true" />
            <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
              <div className="flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-widest text-primary/60">Journey illustration</span><span className="rounded-full bg-accent px-2 py-1 text-[10px] font-semibold text-primary">Markets</span></div>
              <div className="mt-5 flex items-center gap-3"><span className="flex size-12 items-center justify-center rounded-xl bg-[#f5f4ec] text-primary">{selected === "sell" ? <Leaf aria-hidden="true" /> : <Tractor aria-hidden="true" />}</span><div><p className="text-xs text-primary/60">{journey.label}</p><p className="mt-1 font-semibold text-primary">{journey.product}</p></div></div>
              <p className="mt-5 border-y border-primary/10 py-4 text-xs text-primary/65">{journey.detail}</p>
              <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-primary"><Check size={16} aria-hidden="true" /> Request received <ArrowRight size={14} className="ml-auto" aria-hidden="true" /></div>
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-accent p-3 text-xs font-semibold text-primary"><span className="size-2 rounded-full bg-primary motion-safe:animate-pulse" aria-hidden="true" />{journey.status}</div>
              <p className="mt-4 text-[10px] leading-relaxed text-primary/60">Your sales agent keeps the next steps clear.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
