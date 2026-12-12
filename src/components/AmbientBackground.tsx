import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

type Props = {
  readonly accentColor?: string;
};

export const AmbientBackground: React.FC<Props> = ({
  accentColor = COLORS.orchid,
}) => {
  const frame = useCurrentFrame();

  const orb1X = 180 + Math.sin(frame * 0.025) * 70;
  const orb1Y = 260 + Math.cos(frame * 0.02) * 55;

  const orb2X = 860 + Math.cos(frame * 0.022) * 80;
  const orb2Y = 1020 + Math.sin(frame * 0.018) * 70;

  const orb3X = 360 + Math.sin(frame * 0.019 + 1.5) * 90;
  const orb3Y = 1660 + Math.cos(frame * 0.024) * 50;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${COLORS.bgDeep} 0%, ${COLORS.bgMid} 52%, ${COLORS.bgPlum} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle drifting radial glow orbs */}
      <div
        style={{
          position: "absolute",
          left: orb1X - 380,
          top: orb1Y - 380,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor}38 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: orb2X - 420,
          top: orb2Y - 420,
          width: 840,
          height: 840,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.magenta}30 0%, transparent 72%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: orb3X - 360,
          top: orb3Y - 360,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.purple}44 0%, transparent 70%)`,
        }}
      />
      {/* Faint structural dot grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.065) 1.2px, transparent 1.2px)",
          backgroundSize: "38px 38px",
          opacity: 0.55,
        }}
      />
    </AbsoluteFill>
  );
};
