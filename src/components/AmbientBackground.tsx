import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

type Props = {
  readonly accentColor?: string;
  readonly beatPulse?: boolean;
};

export const AmbientBackground: React.FC<Props> = ({
  accentColor = COLORS.orchid,
  beatPulse = false,
}) => {
  const frame = useCurrentFrame();

  const orb1X = 200 + Math.sin(frame * 0.02) * 55;
  const orb1Y = 280 + Math.cos(frame * 0.018) * 45;

  const orb2X = 850 + Math.cos(frame * 0.018) * 60;
  const orb2Y = 1040 + Math.sin(frame * 0.016) * 55;

  const orb3X = 380 + Math.sin(frame * 0.016 + 1.5) * 65;
  const orb3Y = 1640 + Math.cos(frame * 0.02) * 45;

  // Gentle 120 BPM beat luminance lift without harsh chroma saturation spikes
  const beatDecay = beatPulse ? Math.pow(1 - (frame % 15) / 15, 2.2) : 0;
  const glowAlpha1 = beatPulse
    ? Math.round((0.18 + 0.16 * beatDecay) * 255)
        .toString(16)
        .padStart(2, "0")
    : "2A";
  const glowAlpha2 = beatPulse
    ? Math.round((0.14 + 0.12 * beatDecay) * 255)
        .toString(16)
        .padStart(2, "0")
    : "22";

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${COLORS.bgDeep} 0%, ${COLORS.bgMid} 52%, ${COLORS.bgPlum} 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: orb1X - 420,
          top: orb1Y - 420,
          width: 840,
          height: 840,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}${glowAlpha1} 0%, transparent 72%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: orb2X - 440,
          top: orb2Y - 440,
          width: 880,
          height: 880,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.magenta}${glowAlpha2} 0%, transparent 74%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: orb3X - 400,
          top: orb3Y - 400,
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.purple}36 0%, transparent 72%)`,
        }}
      />
    </AbsoluteFill>
  );
};
