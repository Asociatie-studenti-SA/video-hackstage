import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AmbientBackground } from "../components/AmbientBackground";
import { COLORS, FONT_FAMILY } from "../theme";

const METRICS = [
  { value: "6 Tabs", label: "Feed, Map, Stage, Rank, Food, Collabs" },
  { value: "4 Modals", label: "Friends, Alerts, Settings, Vendor KDS" },
  { value: "3 Consoles", label: "WBT Studio, Judge Mirror, Ops Console" },
  { value: "100%", label: "Client-Side Interactive Sandbox" },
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
          padding: "110px 64px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "center",
        }}
      >
        {/* Top Logo + Closing Statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            opacity: interpolate(heroSpring, [0, 0.55], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(heroSpring, [0, 1], [35, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
          }}
        >
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 32,
              background:
                "linear-gradient(135deg, #D946EF 0%, #9E218C 55%, #6A1B9A 100%)",
              border: "2px solid rgba(255,255,255,0.34)",
              boxShadow: "0 24px 65px rgba(217,70,239,0.48)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: 52,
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

          <p
            style={{
              margin: 0,
              color: COLORS.textSecondary,
              fontSize: 34,
              fontWeight: 600,
              lineHeight: 1.28,
              maxWidth: 820,
            }}
          >
            Everything a Festival Needs.
            <br />
            One Unified Platform.
          </p>
        </div>

        {/* 2x2 Summary Cards */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 22,
          }}
        >
          {METRICS.map((m, idx) => {
            const cardSpring = spring({
              frame: frame - (10 + idx * 6),
              fps,
              config: { damping: 16, stiffness: 140 },
            });
            return (
              <div
                key={m.value}
                style={{
                  padding: "30px 24px",
                  borderRadius: 26,
                  background: COLORS.glassBg,
                  border: `1.5px solid ${COLORS.glassBorder}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  opacity: interpolate(cardSpring, [0, 0.5], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  transform: `scale(${interpolate(
                    cardSpring,
                    [0, 1],
                    [0.88, 1],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }
                  )})`,
                }}
              >
                <div
                  style={{
                    color: COLORS.orchid,
                    fontSize: 44,
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {m.value}
                </div>
                <div
                  style={{
                    color: COLORS.textSecondary,
                    fontSize: 22,
                    fontWeight: 500,
                    lineHeight: 1.3,
                  }}
                >
                  {m.label}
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
