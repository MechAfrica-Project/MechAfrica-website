"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import { PHOTO_QUALITY } from "@/components/marketing/styles";

const MotionImage = motion.create(Image);

const EASE = [0.16, 1, 0.3, 1] as const;

/** Wide photo at the top of a page. Its base slopes up to the right, with a lime line under it. */
export function SlantedPhoto({
  src,
  alt,
  position = "50% 50%",
}: {
  src: StaticImageData;
  alt: string;
  /** CSS object-position, for photos whose subject is not in the middle. */
  position?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-[calc(150px+6vw)] w-full sm:h-[calc(220px+6vw)] md:h-[calc(320px+6vw)] lg:h-[calc(400px+6vw)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#a7ec33]"
        style={{ clipPath: "polygon(0 calc(100% - 2vw), 100% calc(100% - 9vw), 100% calc(100% - 4vw), 0 100%)" }}
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 8vw), 0 calc(100% - 1vw))" }}
      >
        <MotionImage
          src={src}
          alt={alt}
          fill
          priority
          sizes="100vw"
          quality={PHOTO_QUALITY}
          className="object-cover"
          style={{ objectPosition: position }}
          initial={reduceMotion ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
        />
      </div>
    </div>
  );
}
