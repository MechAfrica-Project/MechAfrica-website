import { nsorommaPath } from "./core/nsoromma";
import { FESTIVE } from "./palette";

/**
 * The December harvest, drawn as baubles. Each one hangs from 0,0 and is about
 * 30 wide by 56 tall.
 */
export type OrnamentKind = "maize" | "cocoa" | "soy" | "rice" | "star";

const THREAD = <path d="M0 0V13" stroke={FESTIVE.night} strokeWidth="1.2" />;

function Maize() {
  return (
    <>
      {THREAD}
      <path d="M-9 25C-9 14 9 14 9 25C9 40 4 50 0 53C-4 50-9 40-9 25Z" fill={FESTIVE.gold} />
      <g stroke="#c98a00" strokeWidth="0.9" fill="none" opacity="0.75">
        <path d="M-4 17C-5.5 30-4 42-1.5 50M0 16V52M4 17C5.5 30 4 42 1.5 50" />
        <path d="M-8 26Q0 29.5 8 26M-8.5 32Q0 35.5 8.5 32M-7.5 38Q0 41.5 7.5 38M-5.5 44Q0 47 5.5 44" />
      </g>
      <path d="M0 10C-13 13-18 27-12 41C-10 31-6 23 1 18Z" fill={FESTIVE.green} />
      <path d="M0 10C13 13 18 27 12 41C10 31 6 23-1 18Z" fill={FESTIVE.leaf} />
    </>
  );
}

function Cocoa() {
  return (
    <>
      {THREAD}
      <path d="M-1.6 9H1.600V16H-1.600Z" fill="#6b3a1e" />
      <path d="M0 14C10 15 13 26 11 37C9 47 4 53 0 57C-4 53-9 47-11 37C-13 26-10 15 0 14Z" fill={FESTIVE.pod} />
      <path d="M0 14C5 16 6.5 26 5.5 37C4.5 47 2 53 0 57C-2 53-4.5 47-5.5 37C-6.5 26-5 16 0 14Z" fill={FESTIVE.orange} />
      <path d="M0 15V56M-8.5 22C-9.5 32-7.5 44-3 52M8.5 22C9.5 32 7.5 44 3 52" stroke="#8f2d10" strokeWidth="1" fill="none" opacity="0.55" />
      <path d="M-3.5 21C-4.5 28-4.2 34-3.2 40" stroke="#ffd9b8" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.75" />
    </>
  );
}

function Soy() {
  return (
    <>
      {THREAD}
      <path
        d="M0 12C8 13 10 20 7.5 25C11.5 29 11 36 7.5 39C9.5 45 6 52 1 57C-4 53-7.5 48-6.5 42C-10 38-10 30-6.5 26C-9.5 20-7 13 0 12Z"
        fill={FESTIVE.leaf}
      />
      <circle cx="0.5" cy="20" r="5.2" fill={FESTIVE.lime} />
      <circle cx="0.5" cy="33" r="5.8" fill={FESTIVE.lime} />
      <circle cx="0.8" cy="45.5" r="4.8" fill={FESTIVE.lime} />
      <path d="M-2 18.500Q-1 16.5 1 16.500M-2.5 31Q-1.5 28.8 1 28.800M-1.5 44Q-0.5 42.2 1.2 42.2" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.8" />
    </>
  );
}

/** Seven stems bending outwards under full heads of grain, tied like a sheaf. */
const RICE_STEMS = [-3, 3, -2, 2, -1, 1, 0].map((lean) => {
  const tipX = lean * 5;
  const tipY = 55 - Math.abs(lean) * 4;
  const at = (along: number) => ({
    x: tipX * along ** 1.7,
    y: 19 + (tipY - 19) * along,
  });
  const grains = [0.42, 0.55, 0.68, 0.81, 0.93].flatMap((along) =>
    [-1, 1].map((side) => {
      const { x, y } = at(along);
      return { x: x + side * 1.7, y, angle: -lean * 9 * along - side * 24 };
    }),
  );
  return { lean, tip: { x: tipX, y: tipY }, grains };
});

function Rice() {
  return (
    <>
      {THREAD}
      <path d="M-5 11L0 19L5 11M-2 9L0 19L2 9" stroke="#b98412" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {RICE_STEMS.map(({ lean, tip, grains }) => (
        <g key={lean} fill={Math.abs(lean) % 2 ? FESTIVE.gold : FESTIVE.grain} stroke="#a87408" strokeWidth="0.35">
          <path d={`M0 19Q${tip.x * 0.2} ${tip.y * 0.62} ${tip.x} ${tip.y}`} strokeWidth="1.1" fill="none" />
          {grains.map(({ x, y, angle }) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="1.7" ry="3.8" transform={`rotate(${angle} ${x} ${y})`} />
          ))}
          <ellipse cx={tip.x} cy={tip.y + 1} rx="1.7" ry="3.8" />
        </g>
      ))}
      <rect x="-4.2" y="16.5" width="8.4" height="4.6" rx="2.3" fill={FESTIVE.green} />
    </>
  );
}

const STAR = nsorommaPath(23);

function Star({ glowId }: { glowId: string }) {
  return (
    <>
      <path d="M0 0V14" stroke={FESTIVE.night} strokeWidth="1.2" />
      <circle cy="35" r="40" fill={`url(#${glowId})`} />
      <path d={STAR} transform="translate(0 35)" fill={FESTIVE.gold} fillRule="evenodd" />
    </>
  );
}

export function Ornament({ kind, glowId }: { kind: OrnamentKind; glowId: string }) {
  switch (kind) {
    case "maize":
      return <Maize />;
    case "cocoa":
      return <Cocoa />;
    case "soy":
      return <Soy />;
    case "rice":
      return <Rice />;
    case "star":
      return <Star glowId={glowId} />;
  }
}
