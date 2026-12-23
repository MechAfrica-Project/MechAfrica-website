/** Brand colours, plus the tractor's orange and a lamp white for the glow. */
export const FESTIVE = {
  night: "#04301f",
  green: "#00623b",
  leaf: "#2f9150",
  lime: "#a7ec33",
  gold: "#f4b000",
  grain: "#e2a81c",
  orange: "#f0642d",
  pod: "#c4431a",
  lamp: "#ffe58a",
} as const;

export const BULB_COLORS: string[] = [FESTIVE.gold, FESTIVE.lime, FESTIVE.orange, FESTIVE.lamp];
