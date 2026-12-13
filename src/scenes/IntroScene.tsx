import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AmbientBackground } from "../components/AmbientBackground";
import { PhoneMockup } from "../components/PhoneMockup";
import { COLORS, FONT_FAMILY, PILLAR_COLORS } from "../theme";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  const textSpring = spring({
    frame: frame - 7,
    fps,
    config: { damping: 17, stiffness: 120 },
  });

  const pillSpring = spring({
    frame: frame - 16,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <AmbientBackground accentColor={COLORS.orchid} beatPulse />

      <AbsoluteFill
        style={{
          padding: "74px 56px 52px 56px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Top Hero Brand Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 14,
          }}
        >
          {/* SB Logo Mark */}
          <div
            style={{
              width: 106,
              height: 106,
              borderRadius: 28,
              background:
                "linear-gradient(135deg, #D946EF 0%, #9E218C 55%, #6A1B9A 100%)",
              border: "2px solid rgba(255,255,255,0.34)",
              boxShadow: "0 20px 55px rgba(217,70,239,0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: 46,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              opacity: interpolate(logoSpring, [0, 0.5], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(logoSpring, [0, 1], [0.65, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })})`,
            }}
          >
            SB
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              opacity: interpolate(textSpring, [0, 0.5], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(textSpring, [0, 1], [28, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            <h1
              style={{
                margin: 0,
                color: COLORS.textPrimary,
                fontSize: 82,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}
            >
              StageBuddy
            </h1>
            <p
              style={{
                margin: 0,
                color: COLORS.textSecondary,
                fontSize: 31,
                fontWeight: 600,
                lineHeight: 1.25,
              }}
            >
              All-in-One Festival Companion
            </p>
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: COLORS.orchid,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              HackStage 2026 · Nibiru Costinești
            </div>
          </div>

          {/* 2 Core Pillars Preview Pills */}
          <div
            style={{
              marginTop: 4,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
              opacity: interpolate(pillSpring, [0, 0.6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(pillSpring, [0, 1], [0.92, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })})`,
            }}
          >
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                background: `${PILLAR_COLORS.community}24`,
                border: `1.5px solid ${PILLAR_COLORS.community}77`,
                color: "#FFFFFF",
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              01 · Community &amp; Artist Engagement
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                background: `${PILLAR_COLORS.qol}24`,
                border: `1.5px solid ${PILLAR_COLORS.qol}77`,
                color: "#FFFFFF",
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              02 · Festival Quality of Life
            </div>
          </div>
        </div>

        {/* Rising Phone-Mode Preview */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 8,
          }}
        >
          <PhoneMockup
            screens={[
              {
                src: "screenshots-v2/01-feed.png",
                startFrame: 0,
                badge: "Phone Mode · RO UI",
              },
            ]}
            scale={0.78}
            tiltDeg={0}
            enterDelay={8}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
