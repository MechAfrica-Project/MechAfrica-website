"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";

import { emitFestive } from "./core/festive-events";
import {
  readFlag,
  setFestiveEnabled,
  useFestive,
  usePrefersReducedMotion,
  writeFlag,
} from "./core/festive-store";
import { nsorommaPath } from "./core/nsoromma";
import styles from "./festive.module.css";
import { FESTIVE } from "./palette";
import { TractorSleigh } from "./TractorSleigh";

const STAR = nsorommaPath(11);
/** Narrower than this, an open card would sit on top of the page's content. */
const OPENS_ITSELF_FROM_PX = 1280;
const OPEN_AFTER_MS = 3200;
const CLOSE_AFTER_MS = 14000;

/**
 * A greeting in the corner of the page. On wide screens it opens by itself once
 * per visitor for Christmas and once for New Year; elsewhere it waits to be
 * tapped. Folded away, it stays as the switch for the decorations.
 */
export function GreetingCard() {
  const { phase, enabled, newYear, seasonId } = useFestive();
  const still = usePrefersReducedMotion();
  // "closing" keeps the card on the page while it folds away.
  const [card, setCard] = useState<"closed" | "open" | "closing">("closed");
  const open = card === "open";
  const [unattended, setUnattended] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const cardId = useId();
  const isNewYear = phase === "newyear";
  const seenKey = `festive:${seasonId}:${phase}:greeted`;

  useEffect(() => {
    if (!enabled || readFlag(seenKey) || window.innerWidth < OPENS_ITSELF_FROM_PX) return;
    const timer = setTimeout(() => {
      writeFlag(seenKey, true);
      setUnattended(true);
      setCard("open");
    }, OPEN_AFTER_MS);
    return () => clearTimeout(timer);
  }, [enabled, seenKey]);

  // Nobody asked for this card, so it leaves by itself unless someone uses it.
  useEffect(() => {
    if (!open || !unattended) return;
    const timer = setTimeout(() => setCard(still ? "closed" : "closing"), CLOSE_AFTER_MS);
    return () => clearTimeout(timer);
  }, [open, unattended, still]);

  const fold = () => setCard(still ? "closed" : "closing");

  const close = () => {
    fold();
    toggleRef.current?.focus({ preventScroll: true });
  };

  const onToggle = () => {
    if (!enabled) {
      setFestiveEnabled(true);
      return;
    }
    setUnattended(false);
    if (open) fold();
    else setCard("open");
  };

  const label = !enabled ? "Turn on decorations" : open ? "Close greeting" : "Open our greeting";

  return (
    <div
      data-festive="greeting"
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 font-sans sm:bottom-6 sm:right-6"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) close();
      }}
    >
      {card !== "closed" && (
        <section
          id={cardId}
          aria-label="Season's greetings from MechAfrica"
          className={`relative w-[min(356px,calc(100vw-32px))] overflow-hidden rounded-[28px] bg-white shadow-[0_24px_60px_-12px_rgba(4,48,31,0.38)] ${open ? styles.unfold : styles.fold}`}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && !open) setCard("closed");
          }}
          onPointerEnter={() => setUnattended(false)}
          onFocus={() => setUnattended(false)}
        >
          <TractorSleigh />
          <button
            type="button"
            onClick={close}
            aria-label="Close greeting"
            className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-black/25 text-white transition-colors hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="size-4" />
          </button>
          <div className="px-6 pb-5 pt-5">
            <p className="font-serif text-[28px] font-bold leading-none text-primary" lang="ak">
              Afehyia pa
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/80">
              {isNewYear
                ? `Happy New Year from all of us at MechAfrica. May ${newYear} bring you a good harvest.`
                : "Merry Christmas from all of us at MechAfrica. Thank you for growing with us this year."}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              {!still && (
                <Button
                  className="h-11 rounded-full px-5"
                  onClick={() =>
                    isNewYear ? emitFestive("fireworks", {}) : emitFestive("gust", { strength: 1 })
                  }
                >
                  {isNewYear ? "Light the fireworks" : "Send a breeze"}
                </Button>
              )}
              <button
                type="button"
                className="min-h-11 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                onClick={() => {
                  setFestiveEnabled(false);
                  close();
                }}
              >
                Turn off decorations
              </button>
            </div>
          </div>
        </section>
      )}

      <button
        ref={toggleRef}
        type="button"
        onClick={onToggle}
        aria-label={label}
        title={label}
        aria-expanded={enabled ? open : undefined}
        aria-controls={open ? cardId : undefined}
        className="grid size-[52px] place-items-center rounded-full ring-2 ring-white shadow-[0_10px_28px_-6px_rgba(4,48,31,0.5)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        style={{ background: enabled ? FESTIVE.green : "#fff" }}
      >
        <svg width="36" height="36" viewBox="-14 -14 28 28" aria-hidden="true">
          <path
            d={STAR}
            fillRule="evenodd"
            fill={enabled ? FESTIVE.gold : "none"}
            stroke={enabled ? "none" : FESTIVE.green}
            strokeWidth="1"
            className={enabled ? styles.starTurn : undefined}
          />
        </svg>
      </button>
    </div>
  );
}
