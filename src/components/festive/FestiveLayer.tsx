"use client";

import { useEffect } from "react";

import { emitFestive } from "./core/festive-events";
import { useFestive, usePrefersReducedMotion } from "./core/festive-store";
import { ParticleField } from "./core/ParticleField";
import { GreetingCard } from "./GreetingCard";
import { FESTIVE } from "./palette";

/** Grain husks on the Harmattan wind: Ghana's December has dust, not snow. */
const CHAFF = {
  count: 46,
  shape: "chaff" as const,
  colors: [FESTIVE.gold, FESTIVE.grain, "#c98a1a", "#8fcf2a"],
  sparkColors: [FESTIVE.gold, FESTIVE.orange, FESTIVE.gold, FESTIVE.green],
  wind: -34,
  fall: 17,
};

const FIREWORKS_AFTER_MS = 1600;

/** Everything festive that belongs to the whole page rather than one component. */
export default function FestiveLayer() {
  const { phase, enabled } = useFestive();
  const still = usePrefersReducedMotion();
  const animated = enabled && !still;

  useEffect(() => {
    if (phase !== "newyear" || !animated) return;
    const timer = setTimeout(() => emitFestive("fireworks", {}), FIREWORKS_AFTER_MS);
    return () => clearTimeout(timer);
  }, [phase, animated]);

  return (
    <>
      {animated && <ParticleField look={CHAFF} zIndex={30} />}
      <GreetingCard />
    </>
  );
}
