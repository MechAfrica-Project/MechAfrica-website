import { useId } from "react";

import { nsorommaPath } from "./core/nsoromma";
import styles from "./festive.module.css";
import { FESTIVE } from "./palette";

const STARS = [
  [22, 24, 1.1], [58, 46, 0.8], [92, 18, 1.2], [128, 38, 0.8], [166, 16, 1], [196, 44, 0.7],
  [262, 16, 0.9], [36, 62, 0.7], [312, 58, 0.8], [12, 44, 0.7], [110, 58, 0.7],
];

function Wheel({ x, y, radius, small }: { x: number; y: number; radius: number; small?: boolean }) {
  const tread = (Math.PI * 2 * (radius - 1.4)) / 14;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={small ? `${styles.wheel} ${styles.wheelSmall}` : styles.wheel}>
        <circle r={radius} fill="#0b1f15" />
        <circle
          r={radius - 1.4}
          fill="none"
          stroke="#35503f"
          strokeWidth="2"
          strokeDasharray={`${tread * 0.45} ${tread * 0.55}`}
        />
        <circle r={radius * 0.52} fill={FESTIVE.orange} />
        <path
          d={`M0 ${-radius * 0.4}V${radius * 0.4}M${-radius * 0.4} 0H${radius * 0.4}`}
          stroke={FESTIVE.pod}
          strokeWidth="1.6"
        />
      </g>
    </g>
  );
}

function Gift({ x, y, width, height, box, ribbon }: Record<"x" | "y" | "width" | "height", number> & { box: string; ribbon: string }) {
  const middle = x + width / 2;
  return (
    <>
      <rect x={x} y={y} width={width} height={height} rx="1.6" fill={box} />
      <path d={`M${middle} ${y}V${y + height}`} stroke={ribbon} strokeWidth="2.6" />
      <path
        d={`M${middle} ${y}C${middle - 7} ${y - 7} ${middle - 8} ${y - 1} ${middle} ${y}C${middle + 7} ${y - 7} ${middle + 8} ${y - 1} ${middle} ${y}`}
        stroke={ribbon}
        strokeWidth="1.7"
        fill="none"
      />
    </>
  );
}

/** Christmas arrives by tractor: a farmer hauling a trailer of gifts and grain. */
export function TractorSleigh() {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg viewBox="0 0 336 138" aria-hidden="true" className="block w-full">
      <defs>
        <linearGradient id={`${id}sky`} x2="0" y2="1">
          <stop stopColor={FESTIVE.night} />
          <stop offset="1" stopColor="#0a7046" />
        </linearGradient>
        <radialGradient id={`${id}halo`}>
          <stop stopColor={FESTIVE.gold} stopOpacity="0.6" />
          <stop offset="1" stopColor={FESTIVE.gold} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}beam`}>
          <stop stopColor={FESTIVE.lamp} stopOpacity="0.75" />
          <stop offset="1" stopColor={FESTIVE.lamp} stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="336" height="138" fill={`url(#${id}sky)`} />
      {STARS.map(([x, y, radius]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={radius} fill={FESTIVE.lamp} opacity="0.75" />
      ))}
      <circle cx="226" cy="36" r="44" fill={`url(#${id}halo)`} className={styles.glow} />
      <g transform="translate(226 36)">
        <path d={nsorommaPath(17)} fill={FESTIVE.gold} fillRule="evenodd" className={styles.starTurn} />
      </g>

      {/* The same slanted fields as the home page hero. */}
      <path d="M0 96L336 78V138H0Z" fill="#0f8a55" />
      <path d="M0 122L336 116V138H0Z" fill={FESTIVE.lime} />

      <g className={styles.driveIn}>
        <g transform="translate(36 62)">
          <path d="M66 50H92" stroke="#0b1f15" strokeWidth="3" />
          <Gift x={8} y={14} width={19} height={17} box={FESTIVE.lime} ribbon={FESTIVE.green} />
          <Gift x={29} y={6} width={23} height={25} box={FESTIVE.orange} ribbon={FESTIVE.lamp} />
          <path d="M53 31C50 24 53 18 58 17L57 13H67L66 17C71 18 74 24 71 31Z" fill="#d9b36c" />
          <path d="M57 18H67" stroke="#8f6a2c" strokeWidth="1.6" />
          <path d="M58 13C57 6 61 4 62 13M62 13C63 3 68 5 66 13" fill={FESTIVE.gold} stroke="#c98a00" strokeWidth="0.7" />
          <rect y="30" width="76" height="18" rx="3" fill={FESTIVE.gold} />
          <path d="M0 39H76M19 30V48M38 30V48M57 30V48" stroke="#c98a00" strokeWidth="1.2" />
          <Wheel x={17} y={54} radius={9} small />
          <Wheel x={58} y={54} radius={9} small />
        </g>

        <g transform="translate(124 47)">
          <path d="M92 42L206 30V72L92 50Z" fill={`url(#${id}beam)`} />
          <path d="M20 34L24 8H49L55 34Z" fill="#c9efdc" />
          <circle cx="37" cy="21" r="5.2" fill="#5a3421" />
          <path d="M29 34C29 27 45 27 45 34Z" fill={FESTIVE.green} />
          <path d="M28 18.500C32 16 42 16 46 18.500C44 20 30 20 28 18.500Z" fill={FESTIVE.grain} />
          <path d="M32.5 17C32.5 11.5 41.5 11.5 41.5 17Z" fill={FESTIVE.gold} />
          <path d="M20 34L24 8M49 8L55 34" stroke={FESTIVE.pod} strokeWidth="2.6" />
          <rect x="19" y="3" width="35" height="6" rx="3" fill={FESTIVE.orange} />
          <path d="M52 32H84C90 32 92 36 92 41V52H36V34Z" fill={FESTIVE.orange} />
          <path d="M60 38H78M60 42H78" stroke={FESTIVE.pod} strokeWidth="1.8" strokeLinecap="round" />
          <rect x="66" y="14" width="4" height="19" rx="1.5" fill="#0b1f15" />
          <circle cx="91" cy="42" r="3.2" fill={FESTIVE.lamp} />
          <path d="M4 50C4 34 40 32 44 52H34C32 42 14 42 12 52H4Z" fill={FESTIVE.pod} />
          <Wheel x={24} y={56} radius={17} />
          <Wheel x={80} y={62} radius={11} small />
        </g>
      </g>
    </svg>
  );
}
