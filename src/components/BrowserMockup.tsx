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
  readonly badge?: string;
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
    config: { damping: 18, stiffness: 135 },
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

  const badgeSpring = spring({
    frame: elapsed - 2,
    fps,
    config: { damping: 16, stiffness: 170 },
  });

  const fadeProg = interpolate(elapsed, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 988,
        display: "flex",
        flexDirection: "column",
        gap: 22,
        opacity: interpolate(enter, [0, 0.5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${Math.round(
          interpolate(enter, [0, 1], [40, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        )}px)`,
      }}
    >
      {/* Desktop browser window card */}
      <div
        style={{
          position: "relative",
          width: "100%",
          borderRadius: 24,
          background: "#171324",
          border: "2px solid #352B4A",
          boxShadow: "0 26px 64px rgba(0, 0, 0, 0.58)",
          overflow: "hidden",
        }}
      >
        {/* Browser top chrome: dots left, URL center, badge integrated right */}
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
              color: COLORS.textSecondary,
              fontFamily: FONT_FAMILY,
              fontSize: 17,
              fontWeight: 600,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {active.url}
          </div>

          {active.badge && (
            <div
              style={{
                flexShrink: 0,
                padding: "6px 15px",
                borderRadius: 999,
                background: "linear-gradient(135deg, #1FA351 0%, #0D8074 100%)",
                border: "1px solid rgba(255,255,255,0.28)",
                color: "#FFFFFF",
                fontFamily: FONT_FAMILY,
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
          )}
        </div>

        {/* Crisp 1:1 unzoomed viewport screenshot */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 780,
            overflow: "hidden",
            background: "#F8F5FA",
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
                objectPosition: "top center",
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
              objectPosition: "top center",
              opacity: activeIdx > 0 ? fadeProg : 1,
            }}
          />
        </div>
      </div>

      {/* 3 Structured English feature cards below browser */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {highlights.map((item, idx) => {
          const itemSpring = spring({
            frame: frame - (10 + idx * 7),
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
                padding: "16px 22px",
                borderRadius: 20,
                background: "rgba(255, 255, 255, 0.08)",
                border: `1px solid ${COLORS.glassBorder}`,
                opacity: interpolate(itemSpring, [0, 0.6], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${Math.round(
                  interpolate(itemSpring, [0, 1], [24, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                )}px)`,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: "linear-gradient(135deg, #A22292 0%, #6D1B8F 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <div
                  style={{
                    color: COLORS.textPrimary,
                    fontFamily: FONT_FAMILY,
                    fontSize: 23,
                    fontWeight: 700,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    color: COLORS.textSecondary,
                    fontFamily: FONT_FAMILY,
                    fontSize: 19,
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
