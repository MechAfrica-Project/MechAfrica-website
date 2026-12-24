"use client";

import { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { SlantedPhoto } from "@/components/marketing/SlantedPhoto";

const EASE = [0.16, 1, 0.3, 1] as const;

export function PageHero({
  heroImage,
  heroAlt,
  heroPosition,
  heading,
  description,
  cta,
  figure,
  className,
}: {
  heroImage: StaticImageData;
  heroAlt: string;
  /** CSS object-position, for photos whose subject is not in the middle. */
  heroPosition?: string;
  heading: string;
  description: string;
  cta?: ReactNode;
  /** Cut-out that hangs over the photo. Position it against the hero, and leave room for it with `className`. */
  figure?: ReactNode;
  /** Spacing of the text block. */
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-white">
      <SlantedPhoto src={heroImage} alt={heroAlt} position={heroPosition} />
      {figure}

      <Container className={cn("relative pb-[calc(6vw+2.5rem)] pt-5 md:pb-[calc(6vw+3.5rem)] md:pt-4 lg:pt-2", className)}>
        <div className={figure ? "md:max-w-[52%]" : "max-w-[820px]"}>
          <motion.h1
            className="font-serif text-[28px] font-bold leading-[1.15] text-primary md:text-4xl lg:text-5xl"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          >
            {heading}
          </motion.h1>
          <motion.p
            className="mt-4 max-w-[640px] text-[15px] leading-relaxed text-primary/85 md:mt-5 lg:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
          >
            {description}
          </motion.p>
          {cta ? (
            <motion.div
              className="mt-6 flex flex-wrap gap-2.5 sm:mt-7"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
            >
              {cta}
            </motion.div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
