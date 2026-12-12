import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY } from "../theme";

export type BrowserScreenItem = {
  readonly src: string;
  readonly url: string;
  readonly startFrame: number;
};

export type ConsoleHighlight = {
  readonly icon: string;
  readonly title: string;
  readonly detail: string;
};

type Props = {
  readonly screens: ReadonlyArray<BrowserScreenItem>;
  readonly highlights: ReadonlyArray<ConsoleHighlight>;
};

export const BrowserMockup: React.FC<Props> = ({ screens, highlights }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  let activeIdx = 0;
  for (let i = 0; i < screens.length; i++) {
    if (frame >= screens[i].startFrame) {
      activeIdx = i;
    }
  }
  const active = screens[activeIdx];
  const prev = activeIdx > 0 ? screens[activeIdx - 1] : null;
  const elapsed = frame - active.startFrame;

  const zoom = interpolate(elapsed, [0, 140], [1, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeProg = interpolate(elapsed, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 970,
        display: "flex",
        flexDirection: "column",
        gap: 28,
        opacity: interpolate(enter, [0, 0.5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(enter, [0, 1], [45, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}px)`,
      }}
    >
      {/* Desktop browser window card */}
      <div
        style={{
          width: "100%",
          borderRadius: 26,
          background: "#171324",
          border: `1.5px solid ${COLORS.glassBorder}`,
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.65), 0 0 50px rgba(176,38,158,0.22)",
          overflow: "hidden",
        }}
      >
        {/* Browser top chrome */}
        <div
          style={{
            height: 52,
            padding: "0 20px",
            background: "#201A33",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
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
              height: 30,
              borderRadius: 999,
              background: "rgba(255,255,255,0.07)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: COLORS.textSecondary,
              fontFamily: FONT_FAMILY,
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: "0.01em",
            }}
          >
            {active.url}
          </div>
        </div>

        {/* Viewport screenshot */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 670,
            overflow: "hidden",
            background: "#FFFFFF",
          }}
        >
          {prev && elapsed < 14 && (
            <Img
              src={staticFile(prev.src)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top center",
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
              objectFit: "cover",
              objectPosition: "top center",
              opacity: activeIdx > 0 ? fadeProg : 1,
              transform: `scale(${zoom})`,
              transformOrigin: "top center",
            }}
          />
        </div>
      </div>

      {/* 3 Structured English feature cards below browser */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {highlights.map((item, idx) => {
          const itemSpring = spring({
            frame: frame - (12 + idx * 8),
            fps,
            config: { damping: 16, stiffness: 140 },
          });
          return (
            <div
              key={item.title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "18px 24px",
                borderRadius: 20,
                background: "rgba(255, 255, 255, 0.08)",
                border: `1px solid ${COLORS.glassBorder}`,
                opacity: interpolate(itemSpring, [0, 0.6], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(itemSpring, [0, 1], [24, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}px)`,
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 14,
                  background: "linear-gradient(135deg, #B0269E 0%, #7B1FA2 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 25,
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div
                  style={{
                    color: COLORS.textPrimary,
                    fontFamily: FONT_FAMILY,
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    color: COLORS.textSecondary,
                    fontFamily: FONT_FAMILY,
                    fontSize: 20,
                    fontWeight: 400,
                  }}
                >
                  {item.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
