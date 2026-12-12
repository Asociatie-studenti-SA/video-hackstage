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
import { COLORS, FONT_FAMILY } from "../theme";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  const textSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 17, stiffness: 120 },
  });

  const pillSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <AmbientBackground accentColor={COLORS.orchid} />

      <AbsoluteFill
        style={{
          padding: "86px 64px 56px 64px",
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
            gap: 18,
          }}
        >
          {/* SB Logo Mark */}
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 30,
              background: "linear-gradient(135deg, #D946EF 0%, #9E218C 55%, #6A1B9A 100%)",
              border: "2px solid rgba(255,255,255,0.32)",
              boxShadow: "0 20px 55px rgba(217,70,239,0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: 48,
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
              gap: 12,
              opacity: interpolate(textSpring, [0, 0.5], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(textSpring, [0, 1], [30, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            <h1
              style={{
                margin: 0,
                color: COLORS.textPrimary,
                fontSize: 84,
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
                fontSize: 32,
                fontWeight: 600,
                lineHeight: 1.25,
              }}
            >
              All-in-One Festival Companion
            </p>
            <div
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.orchid,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              HackStage 2026 · Nibiru Costinești
            </div>
          </div>

          {/* Feature scope summary pill */}
          <div
            style={{
              marginTop: 6,
              padding: "12px 28px",
              borderRadius: 999,
              background: COLORS.glassBg,
              border: `1px solid ${COLORS.glassBorder}`,
              color: COLORS.textPrimary,
              fontSize: 22,
              fontWeight: 700,
              opacity: interpolate(pillSpring, [0, 0.6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(pillSpring, [0, 1], [0.9, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })})`,
            }}
          >
            6 Mobile Tabs · 4 Modals · 3 Web Consoles
          </div>
        </div>

        {/* Rising Phone-Mode Preview */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 12,
          }}
        >
          <PhoneMockup
            screens={[
              {
                src: "screenshots/01-feed-1.png",
                startFrame: 0,
                badge: "Phone Mode · RO UI",
              },
            ]}
            scale={0.86}
            tiltDeg={-2.5}
            enterDelay={10}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
