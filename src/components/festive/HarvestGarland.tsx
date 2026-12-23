"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

import { onFestive } from "./core/festive-events";
import { usePrefersReducedMotion } from "./core/festive-store";
import styles from "./festive.module.css";
import { Ornament, type OrnamentKind } from "./ornaments";
import { BULB_COLORS, FESTIVE } from "./palette";

type Hanging = { kind: OrnamentKind; x: number; y: number };
type Bulb = { x: number; y: number; color: string; delay: number };
type Layout = { wire: string; hanging: Hanging[]; bulbs: Bulb[]; scale: number; height: number };

const CROPS: OrnamentKind[] = ["maize", "cocoa", "rice", "soy"];
const BULB_SPOTS = [0.13, 0.29, 0.71, 0.87];

/** An even number of loops, so the star always hangs dead centre. */
function layOut(width: number): Layout {
  const loops = width < 640 ? 2 : width < 1100 ? 4 : width < 1700 ? 6 : 8;
  const sag = width < 640 ? 15 : 27;
  const scale = width < 640 ? 0.64 : 1.14;
  const span = width / loops;
  const drop = (along: number) => 4 * sag * along * (1 - along);

  let wire = "M0 0";
  const hanging: Hanging[] = [{ kind: "star", x: width / 2, y: 0 }];
  const bulbs: Bulb[] = [];

  for (let loop = 0; loop < loops; loop++) {
    const start = loop * span;
    wire += `Q${start + span / 2} ${sag * 2} ${start + span} 0`;
    hanging.push({ kind: CROPS[loop % CROPS.length], x: start + span / 2, y: sag });
    BULB_SPOTS.forEach((along, index) => {
      const order = loop * BULB_SPOTS.length + index;
      bulbs.push({
        x: start + span * along,
        y: drop(along),
        color: BULB_COLORS[order % BULB_COLORS.length],
        delay: -((order * 1.37) % 7),
      });
    });
  }

  return { wire, hanging, bulbs, scale, height: sag + 84 };
}

/** Lets each ornament hang and swing as its own small pendulum. */
function useSwing(host: React.RefObject<HTMLDivElement | null>, layout: Layout, still: boolean) {
  useEffect(() => {
    const element = host.current;
    if (!element || still) return;

    const groups = Array.from(element.querySelectorAll<SVGGElement>("[data-swing]"));
    const swings = layout.hanging.map(() => ({ angle: 0, speed: 0 }));
    const kicks: { index: number; at: number; push: number }[] = [];
    let frame = 0;
    let last = 0;
    let time = 0;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = last ? Math.min((now - last) / 1000, 0.04) : 1 / 60;
      last = now;
      time += dt;

      for (let i = kicks.length - 1; i >= 0; i--) {
        if (time < kicks[i].at) continue;
        swings[kicks[i].index].speed += kicks[i].push;
        kicks.splice(i, 1);
      }

      layout.hanging.forEach(({ x, y }, index) => {
        const swing = swings[index];
        // A light breeze that crosses the page from right to left.
        const breeze = Math.sin(time * 1.1 + x * 0.006) * (0.5 + 0.35 * Math.sin(time * 0.27));
        swing.speed += (-22 * Math.sin(swing.angle) - 1.15 * swing.speed + breeze) * dt;
        swing.angle = Math.max(-1.25, Math.min(1.25, swing.angle + swing.speed * dt));
        const degrees = ((swing.angle * 180) / Math.PI).toFixed(2);
        groups[index]?.setAttribute(
          "transform",
          `translate(${x} ${y}) rotate(${degrees}) scale(${layout.scale})`,
        );
      });
    };

    const start = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    /** A gust reaches the right-hand ornaments first. */
    const gust = (strength: number) => {
      const width = element.clientWidth || 1;
      layout.hanging.forEach(({ x }, index) => {
        kicks.push({ index, at: time + (1 - x / width) * 0.55, push: 4.2 * strength });
      });
    };

    let pointerX = 0;
    let pointerTime = 0;
    const onPointer = (event: PointerEvent) => {
      const seconds = Math.max(0.008, (event.timeStamp - pointerTime) / 1000);
      const speed = seconds > 0.3 ? 0 : (event.clientX - pointerX) / seconds;
      pointerX = event.clientX;
      pointerTime = event.timeStamp;
      if (!frame) return;
      const box = element.getBoundingClientRect();
      if (event.clientY > box.bottom + 20) return;
      layout.hanging.forEach(({ x, y }, index) => {
        const dx = event.clientX - box.left - x;
        const dy = event.clientY - box.top - y - 34 * layout.scale;
        if (Math.hypot(dx, dy) > 34 * layout.scale) return;
        const tap = event.type === "pointerdown" ? (dx > 0 ? 3.4 : -3.4) : 0;
        swings[index].speed -= Math.max(-1.6, Math.min(1.6, speed * 0.0022)) - tap;
      });
    };

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    observer.observe(element);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    const offGust = onFestive("gust", ({ strength }) => gust(strength));
    gust(0.55); // Still settling from being hung up.

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      offGust();
    };
  }, [host, layout, still]);
}

/** Lights strung under the header, hung with the December harvest. */
export default function HarvestGarland() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const still = usePrefersReducedMotion();
  const layout = useMemo(() => layOut(width), [width]);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const element = hostRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useSwing(hostRef, layout, still);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-festive="garland"
      className="pointer-events-none absolute inset-x-0 top-full overflow-hidden"
      style={{ height: layout.height }}
    >
      {width > 0 && (
        <svg width={width} height={layout.height} className={styles.drop} style={{ overflow: "visible" }}>
          <defs>
            {BULB_COLORS.map((color, index) => (
              <radialGradient key={color} id={`${id}glow${index}`}>
                <stop offset="0" stopColor={color} stopOpacity="0.85" />
                <stop offset="0.35" stopColor={color} stopOpacity="0.35" />
                <stop offset="1" stopColor={color} stopOpacity="0" />
              </radialGradient>
            ))}
            {/* Hollow in the middle, so the ring at the heart of the star stays open. */}
            <radialGradient id={`${id}halo`}>
              <stop offset="0.1" stopColor={FESTIVE.gold} stopOpacity="0" />
              <stop offset="0.42" stopColor={FESTIVE.gold} stopOpacity="0.5" />
              <stop offset="1" stopColor={FESTIVE.gold} stopOpacity="0" />
            </radialGradient>
          </defs>

          <path d={layout.wire} fill="none" stroke={FESTIVE.night} strokeWidth="1.8" />

          {layout.bulbs.map(({ x, y, color, delay }) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${layout.scale})`}>
              <circle
                cy="9"
                r="17"
                fill={`url(#${id}glow${BULB_COLORS.indexOf(color)})`}
                className={styles.glow}
                style={{ animationDelay: `${delay}s` }}
              />
              <rect x="-2.4" y="-1" width="4.8" height="5" rx="1.2" fill={FESTIVE.night} />
              <path d="M-2.4 4H2.400C6 7.5 5 14.5 0 16.500C-5 14.5-6 7.5-2.4 4Z" fill={color} />
              <path d="M-1.9 8Q-2.8 11-1 13" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.85" />
            </g>
          ))}

          {layout.hanging.map(({ kind, x, y }) => (
            <g key={x} data-swing transform={`translate(${x} ${y}) scale(${layout.scale})`}>
              <Ornament kind={kind} glowId={`${id}halo`} />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
