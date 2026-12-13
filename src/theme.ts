import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
});

export const FONT_FAMILY = fontFamily;

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TRANSITION_FRAMES = 15; // Exact 1 beat at 120 BPM (0.5s)
export const TOTAL_FRAMES = 2160; // Exact 72.00s at 30 fps

export const COLORS = {
  bgDeep: "#14081D",
  bgMid: "#260F2E",
  bgPlum: "#3B1945",
  orchid: "#D946EF",
  magenta: "#B0269E",
  purple: "#7B1FA2",
  emerald: "#22C55E",
  cyan: "#06B6D4",
  stageRose: "#F43F5E",
  stormOrange: "#F97316",
  textPrimary: "#FFFFFF",
  textSecondary: "#DDD2EC",
  textMuted: "#B7A6CC",
  bezel: "#14101C",
  bezelRim: "rgba(255, 255, 255, 0.16)",
  glassBg: "rgba(255, 255, 255, 0.08)",
  glassBorder: "rgba(255, 255, 255, 0.16)",
} as const;

export const PILLAR_COLORS = {
  community: COLORS.orchid,
  lightShow: COLORS.stageRose,
  qol: COLORS.emerald,
} as const;
