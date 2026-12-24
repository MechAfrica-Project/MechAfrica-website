"use client";

import * as React from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import QRCode from "react-qr-code";
import { motion, useReducedMotion } from "framer-motion";

import { SlantedBand } from "@/components/marketing/SlantedBand";
import { SlantedPhoto } from "@/components/marketing/SlantedPhoto";
import { PHOTO_QUALITY } from "@/components/marketing/styles";
import { Button } from "@/components/ui/button";

const EASE = [0.16, 1, 0.3, 1] as const;

type DownloadBanner =
  | { type: "qr"; androidUrl: string; iosUrl: string }
  | { type: "cta"; href: string; label: string; heading?: string };

export function SolutionAppSection({
  heading,
  paragraphs,
  heroImage,
  heroAlt,
  heroPosition,
  phoneImage,
  phoneAlt,
  phoneWidth,
  phoneHeight,
  banner,
}: {
  heading: string;
  paragraphs: React.ReactNode[];
  heroImage: StaticImageData;
  heroAlt: string;
  /** CSS object-position, for photos whose subject is not in the middle. */
  heroPosition?: string;
  phoneImage: StaticImageData;
  phoneAlt: string;
  phoneWidth: number;
  phoneHeight: number;
  banner: DownloadBanner;
}) {
  const reduceMotion = useReducedMotion();
  const displayBanner: DownloadBanner = banner.type === "qr" && [banner.androidUrl, banner.iosUrl].some(url => url.startsWith("https://example.com/"))
    ? { type: "cta", heading: "Let’s get you connected", label: "Ask about app access", href: "mailto:hello@mechafrica.com?subject=MechAfrica%20app%20access" }
    : banner;

  return (
    <section className="relative overflow-hidden bg-white">
      <SlantedPhoto src={heroImage} alt={heroAlt} position={heroPosition} />

      <div className="px-5 pb-10 pt-4 sm:px-8 md:px-10 md:pt-6 lg:px-16">
        <div className="grid gap-2 lg:grid-cols-12 lg:items-start lg:gap-10">
          <motion.div
            className="order-2 lg:order-1 lg:col-span-7"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          >
            <h2 className="font-serif text-xl font-bold text-primary sm:text-2xl md:text-3xl lg:text-4xl">
              {heading}
            </h2>
            <div className="mt-3 space-y-3 text-[13px] leading-relaxed text-primary/90 sm:mt-4 sm:text-sm md:mt-5 md:text-base">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <div className="order-1 flex justify-end lg:order-2 lg:col-span-5 lg:justify-center">
            <motion.div
              className="-mt-[calc(100px+3vw)] w-[145px] sm:-mt-[calc(175px+3vw)] sm:w-[230px] md:-mt-[calc(230px+3vw)] md:w-[300px] lg:-mt-[calc(320px+3vw)] lg:w-[360px] xl:-mt-[calc(330px+3vw)] xl:w-[400px]"
              initial={reduceMotion ? false : { opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
            >
              <div className="animate-hover-drift">
                <Image
                  src={phoneImage}
                  alt={phoneAlt}
                  width={phoneWidth}
                  height={phoneHeight}
                  quality={PHOTO_QUALITY}
                  priority
                  className="h-auto w-full object-contain drop-shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <SlantedBand>
        {displayBanner.type === "qr" ? (
          <motion.div
            className="flex flex-col items-start gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-10 md:px-16"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h3 className="font-serif text-xl font-bold text-white sm:text-2xl md:text-3xl">
              Download App
            </h3>
            <div className="flex gap-4 sm:gap-6">
              <div className="text-center">
                <div className="rounded-lg bg-white p-1.5 sm:p-2">
                  <QRCode value={displayBanner.androidUrl} size={64} className="h-auto w-[64px] sm:w-[80px] md:w-[96px]" />
                </div>
                <p className="mt-2 text-[10px] font-bold text-white sm:text-xs md:text-sm">
                  Android Version
                </p>
              </div>
              <div className="text-center">
                <div className="rounded-lg bg-white p-1.5 sm:p-2">
                  <QRCode value={displayBanner.iosUrl} size={64} className="h-auto w-[64px] sm:w-[80px] md:w-[96px]" />
                </div>
                <p className="mt-2 text-[10px] font-bold text-white sm:text-xs md:text-sm">
                  iOS Version
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="flex flex-col items-start gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-10 md:px-16"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h3 className="font-serif text-xl font-bold text-white sm:text-2xl md:text-3xl">
              {displayBanner.heading ?? "Get started"}
            </h3>
            <Button asChild className="h-10 rounded-full bg-white px-6 text-sm font-semibold text-primary hover:bg-white/90 sm:h-12 sm:px-8">
              <a href={displayBanner.href}>{displayBanner.label}</a>
            </Button>
          </motion.div>
        )}
      </SlantedBand>
    </section>
  );
}
