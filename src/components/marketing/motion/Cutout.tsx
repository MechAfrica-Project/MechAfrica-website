"use client";

import * as React from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { cn } from "@/lib/utils";
import { PHOTO_QUALITY } from "@/components/marketing/styles";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * A transparent image that hangs over the slanted bands: it slides in once,
 * drifts gently in place, and moves a little slower than the page on scroll.
 * Position it with `className`; each layer of movement has its own element.
 */
export function Cutout({
  src,
  alt,
  sizes,
  className,
  priority = false,
  from = 0,
  drift = 24,
  rise = 0,
  tilt = 0,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Horizontal distance of the entrance in px. Negative enters from the left. */
  from?: number;
  /** How far the image moves against the scroll, in px. */
  drift?: number;
  /** Height of the idle hover in px. 0 keeps the image still. */
  rise?: number;
  /** Rotation at the top of the idle hover, in degrees. */
  tilt?: number;
}) {
  const reduceMotion = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-drift / 2, drift / 2]);

  return (
    <div ref={ref} className={cn("pointer-events-none", className)}>
      <motion.div style={reduceMotion ? undefined : { y }}>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: from, y: from ? 0 : 40 }}
          whileInView={{ opacity: 1, x: 0, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.1, ease: EASE, delay: priority ? 0.15 : 0 }}
        >
          <div
            className={rise ? "animate-hover-drift" : undefined}
            style={{ "--hover-rise": `${rise}px`, "--hover-tilt": `${tilt}deg` } as React.CSSProperties}
          >
            <Image src={src} alt={alt} sizes={sizes} quality={PHOTO_QUALITY} priority={priority} className="h-auto w-full" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
