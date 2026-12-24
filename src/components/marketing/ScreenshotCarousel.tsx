"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import type { AppScreenshot } from "@/content/site-config";
import { cn } from "@/lib/utils";
import { PHOTO_QUALITY } from "@/components/marketing/styles";

const EASE = [0.16, 1, 0.3, 1] as const;

/** App preview: pick an app, and its phone swings in over two slanted slabs. */
export function ScreenshotCarousel({
  slides,
  className,
}: {
  slides: AppScreenshot[];
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const active = slides[index];

  return (
    <div className={cn("grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14", className)}>
      <div>
        <div className="flex w-full max-w-md rounded-full border border-primary/15 bg-white p-1" role="group" aria-label="Choose an app to preview">
          {slides.map((s, i) => (
            <button
              key={s.audience}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "min-h-11 flex-1 rounded-full px-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:px-4 sm:text-sm",
                i === index ? "bg-primary text-white" : "text-primary hover:bg-accent"
              )}
            >
              {s.audience}
            </button>
          ))}
        </div>
        {/* All three texts share one grid cell, so the page does not jump when the app changes. */}
        <div className="mt-8 grid" aria-live="polite">
          {slides.map((s, i) => (
            <div key={s.audience} className={cn("transition-opacity duration-300 [grid-area:1/1]", i === index ? "opacity-100" : "invisible opacity-0")}>
              <h3 className="font-serif text-2xl font-bold leading-snug text-primary lg:text-3xl">{s.title}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-primary/85 lg:text-lg">{s.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative h-[400px] lg:h-[480px]">
        <div aria-hidden="true" className="absolute inset-y-10 -left-4 -right-4 bg-[#a7ec33] [clip-path:polygon(0_3rem,100%_0,100%_60%,0_70%)] sm:-left-6 sm:-right-6 lg:left-0 lg:-right-[50vw]" />
        <div aria-hidden="true" className="absolute inset-y-10 -left-4 -right-4 bg-primary [clip-path:polygon(0_60%,100%_44%,100%_100%,0_calc(100%-3rem))] sm:-left-6 sm:-right-6 lg:left-0 lg:-right-[50vw]" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.imageSrc}
            className="absolute inset-0"
            initial={reduceMotion ? false : { opacity: 0, x: 50, rotate: 4 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: -30, transition: { duration: 0.18 } }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="animate-hover-drift relative h-full w-full">
              <Image
                src={active.imageSrc}
                alt={`${active.audience} home screen`}
                fill
                sizes="(min-width: 1024px) 480px, 360px"
                quality={PHOTO_QUALITY}
                className="object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
