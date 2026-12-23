"use client";

import { useId } from "react";

import styles from "./festive.module.css";
import { BULB_COLORS, FESTIVE } from "./palette";

type Point = [number, number];

/**
 * Where the lights are pinned to homeTractor.png, in that photo's own pixels
 * (790 x 659): along the cab roof, up to the exhaust, then down the bonnet.
 */
const DRAPES: { from: Point; dip: Point; to: Point; bulbs: number }[] = [
  { from: [146, 80], dip: [214, 82], to: [282, 44], bulbs: 4 },
  { from: [282, 44], dip: [356, 84], to: [428, 82], bulbs: 4 },
  { from: [428, 82], dip: [462, 118], to: [492, 74], bulbs: 2 },
  { from: [492, 74], dip: [520, 214], to: [632, 236], bulbs: 6 },
];

const along = ({ from, dip, to }: (typeof DRAPES)[number], t: number): Point => {
  const mix = (axis: 0 | 1) =>
    (1 - t) ** 2 * from[axis] + 2 * t * (1 - t) * dip[axis] + t ** 2 * to[axis];
  return [mix(0), mix(1)];
};

const BULBS = DRAPES.flatMap((drape) =>
  Array.from({ length: drape.bulbs }, (_, index) => along(drape, (index + 0.5) / drape.bulbs)),
);

const WIRE = DRAPES.map(({ from, dip, to }) => `M${from}Q${dip} ${to}`).join("");

/** Dresses the hero tractor. Lay it over the photo at exactly the same size. */
export default function TractorLights() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg
      viewBox="0 0 790 659"
      aria-hidden="true"
      data-festive="tractor"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <defs>
        {BULB_COLORS.map((color, index) => (
          <radialGradient key={color} id={`${id}lamp${index}`}>
            <stop offset="0" stopColor={color} stopOpacity="0.95" />
            <stop offset="0.4" stopColor={color} stopOpacity="0.4" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>
      <path d={WIRE} fill="none" stroke={FESTIVE.night} strokeWidth="2.5" />
      {BULBS.map(([x, y], index) => {
        const tint = index % BULB_COLORS.length;
        return (
          // The lights come on one by one once the tractor has rolled in.
          <g key={index} className={styles.switchOn} style={{ animationDelay: `${1.3 + index * 0.07}s` }}>
            <circle
              cx={x}
              cy={y + 5}
              r="26"
              fill={`url(#${id}lamp${tint})`}
              className={styles.glow}
              style={{ animationDelay: `${-((index * 1.37) % 7)}s` }}
            />
            <circle cx={x} cy={y + 5} r="7" fill={BULB_COLORS[tint]} />
            <circle cx={x - 2} cy={y + 3} r="2.2" fill="#fff" />
          </g>
        );
      })}
    </svg>
  );
}
