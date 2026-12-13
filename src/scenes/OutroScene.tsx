import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AmbientBackground } from "../components/AmbientBackground";
import { COLORS, FONT_FAMILY, PILLAR_COLORS } from "../theme";

const PILLARS = [
  {
    tag: "PILLAR 01",
    title: "Community & Artist Engagement",
    color: PILLAR_COLORS.community,
    items: [
      "AI Viral Trend Clip Templates",
      "Cross-Platform Live Leaderboards",
      "Real Brand Collabs & Vision Escrow",
      "24×10 GPS Crowd Light Show Creator",
    ],
  },
  {
    tag: "PILLAR 02",
    title: "Public & Organizer Quality of Life",
    color: PILLAR_COLORS.qol,
    items: [
      "Fog-of-War Map Unlock & Storm Mode",
      "Cashless Wristband & Offline QR Pickup",
      "Food Safety Probe & Dijkstra Routing",
      "Centralized Admin & Ops Consoles",
    ],
  },
] as const;

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  const urlSpring = spring({
    frame: frame - 26,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <AmbientBackground accentColor={COLORS.orchid} />

      <AbsoluteFill
        style={{
          padding: "92px 60px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "center",
        }}
      >
        {/* Top Logo + 3 Audiences Statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            opacity: interpolate(heroSpring, [0, 0.55], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(heroSpring, [0, 1], [32, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
          }}
        >
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 30,
              background:
                "linear-gradient(135deg, #D946EF 0%, #9E218C 55%, #6A1B9A 100%)",
              border: "2px solid rgba(255,255,255,0.34)",
              boxShadow: "0 24px 65px rgba(217,70,239,0.48)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: 48,
              fontWeight: 800,
            }}
          >
            SB
          </div>

          <h1
            style={{
              margin: 0,
              color: COLORS.textPrimary,
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.04,
            }}
          >
            StageBuddy
          </h1>

          <div
            style={{
              padding: "11px 28px",
              borderRadius: 999,
              background: COLORS.glassBg,
              border: `1px solid ${COLORS.glassBorder}`,
              color: COLORS.textPrimary,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            Public · Artists · Organizers
          </div>
        </div>

        {/* 2-Pillar Summary Cards */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {PILLARS.map((pillar, idx) => {
            const cardSpring = spring({
              frame: frame - (10 + idx * 8),
              fps,
              config: { damping: 16, stiffness: 135 },
            });
            return (
              <div
                key={pillar.tag}
                style={{
                  padding: "28px 30px",
                  borderRadius: 26,
                  background: COLORS.glassBg,
                  border: `1.5px solid ${pillar.color}66`,
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  opacity: interpolate(cardSpring, [0, 0.55], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  transform: `translateY(${interpolate(
                    cardSpring,
                    [0, 1],
                    [26, 0],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }
                  )}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      padding: "5px 14px",
                      borderRadius: 999,
                      background: `${pillar.color}33`,
                      color: "#FFFFFF",
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: "0.07em",
                    }}
                  >
                    {pillar.tag}
                  </span>
                  <span
                    style={{
                      color: COLORS.textPrimary,
                      fontSize: 27,
                      fontWeight: 800,
                    }}
                  >
                    {pillar.title}
                  </span>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "10px 18px",
                  }}
                >
                  {pillar.items.map((item) => (
                    <div
                      key={item}
                      style={{
                        color: COLORS.textSecondary,
                        fontSize: 21,
                        fontWeight: 500,
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        lineHeight: 1.25,
                      }}
                    >
                      <span style={{ color: pillar.color, fontWeight: 800 }}>
                        ✦
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Web Demo CTA */}
        <div
          style={{
            width: "100%",
            padding: "28px 34px",
            borderRadius: 26,
            background:
              "linear-gradient(135deg, rgba(176,38,158,0.34) 0%, rgba(123,31,162,0.34) 100%)",
            border: "1.5px solid rgba(217,70,239,0.55)",
            boxShadow: "0 20px 55px rgba(0,0,0,0.45)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            opacity: interpolate(urlSpring, [0, 0.6], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(urlSpring, [0, 1], [28, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
          }}
        >
          <div
            style={{
              color: COLORS.textMuted,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Try the Live Interactive Demo
          </div>
          <div
            style={{
              color: COLORS.textPrimary,
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            asociatie-studenti-sa.github.io/web-demo-hackstage
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
