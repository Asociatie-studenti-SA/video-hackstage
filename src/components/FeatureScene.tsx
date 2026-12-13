import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY, TOTAL_FRAMES } from "../theme";
import { AmbientBackground } from "./AmbientBackground";
import {
  BrowserMockup,
  BrowserScreenItem,
  ConsoleHighlight,
} from "./BrowserMockup";
import { PhoneMockup, PhoneScreenItem, TapPoint } from "./PhoneMockup";

export type FeatureSceneProps = {
  readonly pillarLabel?: string;
  readonly stepLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly callouts: ReadonlyArray<string>;
  readonly accentColor?: string;
  readonly beatPulse?: boolean;
  readonly globalStartFrame: number;
  readonly mode: "phone" | "browser";
  readonly phoneScreens?: ReadonlyArray<PhoneScreenItem>;
  readonly phoneTaps?: ReadonlyArray<TapPoint>;
  readonly browserScreens?: ReadonlyArray<BrowserScreenItem>;
  readonly browserHighlights?: ReadonlyArray<ConsoleHighlight>;
};

export const FeatureScene: React.FC<FeatureSceneProps> = ({
  pillarLabel,
  stepLabel,
  title,
  subtitle,
  callouts,
  accentColor = COLORS.orchid,
  beatPulse = false,
  globalStartFrame,
  mode,
  phoneScreens = [],
  phoneTaps = [],
  browserScreens = [],
  browserHighlights = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  const headerY = interpolate(headerSpring, [0, 1], [32, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerOpacity = interpolate(headerSpring, [0, 0.55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const globalProgress = Math.min(
    1,
    Math.max(0, (globalStartFrame + frame) / TOTAL_FRAMES)
  );

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <AmbientBackground accentColor={accentColor} beatPulse={beatPulse} />

      <AbsoluteFill
        style={{
          padding: "54px 52px 52px 52px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Top English Header with Pillar + Step Pills */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 12,
            opacity: headerOpacity,
            transform: `translateY(${headerY}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
            }}
          >
            {pillarLabel && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 18px",
                  borderRadius: 999,
                  background: `${accentColor}26`,
                  border: `1.5px solid ${accentColor}77`,
                  color: "#FFFFFF",
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                }}
              >
                {pillarLabel}
              </div>
            )}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                padding: "8px 18px",
                borderRadius: 999,
                background: COLORS.glassBg,
                border: `1px solid ${COLORS.glassBorder}`,
                color: COLORS.textSecondary,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.07em",
                textTransform: "uppercase",
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: accentColor,
                  boxShadow: `0 0 12px ${accentColor}`,
                }}
              />
              {stepLabel}
            </div>
          </div>

          <h1
            style={{
              margin: 0,
              color: COLORS.textPrimary,
              fontSize: 50,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              maxWidth: 960,
            }}
          >
            {title}
          </h1>

          <p
            style={{
              margin: 0,
              color: COLORS.textSecondary,
              fontSize: 25,
              fontWeight: 400,
              lineHeight: 1.3,
              maxWidth: 900,
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* Center Stage: Phone Mode or Browser Console */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
          }}
        >
          {mode === "phone" ? (
            <PhoneMockup
              screens={phoneScreens}
              taps={phoneTaps}
              scale={0.89}
            />
          ) : (
            <BrowserMockup
              screens={browserScreens}
              highlights={browserHighlights}
            />
          )}
        </div>

        {/* Bottom English Feature Callout Pills */}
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
          {callouts.map((text, idx) => {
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
                  background: "rgba(255, 255, 255, 0.1)",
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
                  transform: `translateY(${interpolate(
                    pillSpring,
                    [0, 1],
                    [20, 0],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }
                  )}px)`,
                }}
              >
                <span style={{ color: accentColor, fontWeight: 800 }}>✦</span>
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
            background: `linear-gradient(90deg, ${COLORS.magenta} 0%, ${accentColor} 100%)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
