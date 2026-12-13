import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AmbientBackground } from "../components/AmbientBackground";
import { COLORS, FONT_FAMILY, PILLAR_COLORS, TOTAL_FRAMES } from "../theme";

type LsPhase = {
  readonly src: string;
  readonly startFrame: number;
  readonly badge: string;
  readonly url: string;
  readonly isCloseup?: boolean;
  readonly highlightGps?: boolean;
};

const PHASES: ReadonlyArray<LsPhase> = [
  {
    src: "screenshots-v2/13-ls-nbn-full.png",
    startFrame: 0,
    badge: "24×10 GPS Matrix · NBN",
    url: "stagebuddy.app/lightshow",
  },
  {
    src: "screenshots-v2/14-ls-closeup-gps.png",
    startFrame: 82,
    badge: "Exact GPS Sector Lock",
    url: "Main Stage · 72m × 30m · Sector GPS",
    isCloseup: true,
    highlightGps: true,
  },
  {
    src: "screenshots-v2/15-ls-marquee.png",
    startFrame: 172,
    badge: "8-Frame Marquee Scroll",
    url: "stagebuddy.app/lightshow · Marquee",
  },
  {
    src: "screenshots-v2/16-ls-heart.png",
    startFrame: 235,
    badge: "Crowd Shape Presets",
    url: "stagebuddy.app/lightshow · Inimă",
  },
  {
    src: "screenshots-v2/17-ls-gentle-sync.png",
    startFrame: 285,
    badge: "Gentle Glow ≤0.5Hz",
    url: "stagebuddy.app/lightshow · Live Sync",
  },
];

const CALLOUTS = [
  "24×10 GPS Crowd Grid",
  "Font 5×7 & Marquee",
  "120 BPM + Gentle Glow",
] as const;

export const LightShowScene: React.FC<{ readonly globalStartFrame: number }> = ({
  globalStartFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  const cardSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  let activeIdx = 0;
  for (let i = 0; i < PHASES.length; i++) {
    if (frame >= PHASES[i].startFrame) {
      activeIdx = i;
    }
  }
  const active = PHASES[activeIdx];
  const prev = activeIdx > 0 ? PHASES[activeIdx - 1] : null;
  const elapsed = frame - active.startFrame;

  const badgeSpring = spring({
    frame: elapsed - 2,
    fps,
    config: { damping: 15, stiffness: 170 },
  });

  const fadeProg = interpolate(elapsed, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const beatPulse = Math.pow(1 - (frame % 15) / 15, 2);

  const globalProgress = Math.min(
    1,
    Math.max(0, (globalStartFrame + frame) / TOTAL_FRAMES)
  );

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <AmbientBackground accentColor={PILLAR_COLORS.lightShow} beatPulse />

      <AbsoluteFill
        style={{
          padding: "52px 46px 52px 46px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Top Header */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 12,
            opacity: interpolate(headerSpring, [0, 0.55], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${Math.round(
              interpolate(headerSpring, [0, 1], [28, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            )}px)`,
          }}
        >
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <div
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                background: `${PILLAR_COLORS.lightShow}33`,
                border: `1.5px solid ${PILLAR_COLORS.lightShow}99`,
                color: "#FFFFFF",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
              }}
            >
              Pillar 1 · Flagship Feature
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 18px",
                borderRadius: 999,
                background: COLORS.glassBg,
                border: `1px solid ${COLORS.glassBorder}`,
                color: "#FFFFFF",
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: PILLAR_COLORS.lightShow,
                  transform: `scale(${1 + beatPulse * 0.35})`,
                }}
              />
              120 BPM · 2.0 HZ
            </div>
          </div>

          <h1
            style={{
              margin: 0,
              color: COLORS.textPrimary,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
            }}
          >
            Light Show Creator
          </h1>

          <p
            style={{
              margin: 0,
              color: COLORS.textSecondary,
              fontSize: 25,
              fontWeight: 400,
              lineHeight: 1.3,
              maxWidth: 920,
            }}
          >
            The crowd becomes the show&apos;s screen — flash patterns &amp; text
            mapped by GPS.
          </p>
        </div>

        {/* Center High-Legibility Desktop Frame + Info Strip */}
        <div
          style={{
            width: 988,
            display: "flex",
            flexDirection: "column",
            gap: 20,
            opacity: interpolate(cardSpring, [0, 0.5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${Math.round(
              interpolate(cardSpring, [0, 1], [36, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            )}px)`,
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              borderRadius: 24,
              background: "#171324",
              border: "2px solid #9D297D",
              boxShadow: "0 28px 68px rgba(0, 0, 0, 0.6)",
              overflow: "hidden",
            }}
          >
            {/* Browser top chrome: dots left, URL center, phase badge integrated right */}
            <div
              style={{
                height: 54,
                padding: "0 18px",
                background: "#201A33",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <div
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: "50%",
                    background: "#FF5F56",
                  }}
                />
                <div
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: "50%",
                    background: "#FFBD2E",
                  }}
                />
                <div
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: "50%",
                    background: "#27C93F",
                  }}
                />
              </div>

              <div
                style={{
                  flex: 1,
                  height: 32,
                  padding: "0 16px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  fontSize: 17,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {active.url}
              </div>

              <div
                style={{
                  flexShrink: 0,
                  padding: "6px 15px",
                  borderRadius: 999,
                  background:
                    "linear-gradient(135deg, #E1306C 0%, #9E218C 100%)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  color: "#FFFFFF",
                  fontSize: 16,
                  fontWeight: 700,
                  opacity: interpolate(badgeSpring, [0, 1], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                {active.badge}
              </div>
            </div>

            {/* Crisp 988x780 viewport matching 2360x1862 aspect ratio with zero blank margins */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 780,
                overflow: "hidden",
                background: active.isCloseup ? "#141022" : "#F8F5FA",
              }}
            >
              {prev && elapsed < 12 && (
                <Img
                  src={staticFile(prev.src)}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    objectPosition: "center center",
                    opacity: 1 - fadeProg,
                  }}
                />
              )}
              <Img
                src={staticFile(active.src)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "center center",
                  opacity: activeIdx > 0 ? fadeProg : 1,
                }}
              />

              {/* Crisp highlight frame around Sector GPS selectat in close-up */}
              {active.highlightGps && (
                <div
                  style={{
                    position: "absolute",
                    left: 48,
                    right: 48,
                    bottom: 4,
                    height: 120,
                    borderRadius: 16,
                    border: `3.5px solid ${PILLAR_COLORS.lightShow}`,
                    opacity: interpolate(elapsed, [6, 16], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    pointerEvents: "none",
                  }}
                />
              )}
            </div>
          </div>

          {/* 2 Compact Key Spec Cards Below Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div
              style={{
                padding: "18px 22px",
                borderRadius: 20,
                background: COLORS.glassBg,
                border: `1px solid ${COLORS.glassBorder}`,
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              <div
                style={{
                  color: PILLAR_COLORS.lightShow,
                  fontSize: 21,
                  fontWeight: 800,
                }}
              >
                📍 240 GPS Crowd Sectors
              </div>
              <div
                style={{
                  color: COLORS.textSecondary,
                  fontSize: 19,
                  lineHeight: 1.3,
                }}
              >
                Main Stage 72m × 30m · exact lat/lon per phone flash.
              </div>
            </div>
            <div
              style={{
                padding: "18px 22px",
                borderRadius: 20,
                background: COLORS.glassBg,
                border: `1px solid ${COLORS.glassBorder}`,
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              <div
                style={{
                  color: COLORS.emerald,
                  fontSize: 21,
                  fontWeight: 800,
                }}
              >
                ⚡ PSE-Safe &amp; Live Sync
              </div>
              <div
                style={{
                  color: COLORS.textSecondary,
                  fontSize: 19,
                  lineHeight: 1.3,
                }}
              >
                2.0 Hz (120 BPM) + Gentle Glow 0.5 Hz cap, synced to phones.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Feature Callouts */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 12,
            marginBottom: 14,
          }}
        >
          {CALLOUTS.map((text, idx) => {
            const pillSpring = spring({
              frame: frame - (8 + idx * 6),
              fps,
              config: { damping: 16, stiffness: 150 },
            });
            return (
              <div
                key={text}
                style={{
                  padding: "11px 20px",
                  borderRadius: 999,
                  background: "rgba(255, 255, 255, 0.11)",
                  border: `1px solid ${COLORS.glassBorder}`,
                  color: COLORS.textPrimary,
                  fontSize: 20,
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  opacity: interpolate(pillSpring, [0, 0.6], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  transform: `translateY(${Math.round(
                    interpolate(pillSpring, [0, 1], [18, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  )}px)`,
                }}
              >
                <span style={{ color: PILLAR_COLORS.lightShow, fontWeight: 800 }}>
                  ✦
                </span>
                {text}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* Global Timeline Progress Bar */}
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 70,
          bottom: 24,
          height: 6,
          borderRadius: 999,
          background: "rgba(255, 255, 255, 0.12)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${globalProgress * 100}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.magenta} 0%, ${PILLAR_COLORS.lightShow} 100%)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
