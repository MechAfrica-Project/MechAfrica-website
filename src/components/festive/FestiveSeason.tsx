"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";

import { startFestiveClock, useFestive } from "./core/festive-store";

const FestiveLayer = dynamic(() => import("./FestiveLayer"), { ssr: false });

/**
 * The season switch. It ships on every page all year but weighs almost nothing:
 * the decorations are a separate download that is only requested in season.
 */
export function FestiveSeason() {
  const { phase } = useFestive();
  useEffect(() => startFestiveClock(), []);
  return phase ? <FestiveLayer /> : null;
}

const HarvestGarland = dynamic(() => import("./HarvestGarland"), { ssr: false });
const TractorLights = dynamic(() => import("./TractorLights"), { ssr: false });

/** Hangs from the bottom edge of the site header. */
export function FestiveGarland() {
  const { phase, enabled } = useFestive();
  return phase && enabled ? <HarvestGarland /> : null;
}

/** Sits on top of the tractor photo in the home page hero. */
export function FestiveTractorLights() {
  const { phase, enabled } = useFestive();
  return phase && enabled ? <TractorLights /> : null;
}
