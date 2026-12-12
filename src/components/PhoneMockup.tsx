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

export type PhoneScreenItem = {
  readonly src: string;
  readonly startFrame: number;
  readonly transition?: "fade" | "slide-up" | "slide-left" | "flash";
  readonly badge?: string;
  readonly glowPulse?: boolean;
};

export type TapPoint = {
  readonly xPct: number;
  readonly yPct: number;
  readonly frame: number;
};

type Props = {
  readonly screens: ReadonlyArray<PhoneScreenItem>;
  readonly taps?: ReadonlyArray<TapPoint>;
  readonly tiltDeg?: number;
  readonly scale?: number;
  readonly enterDelay?: number;
};

export const PhoneMockup: React.FC<Props> = ({
  screens,
  taps = [],
  tiltDeg = 0,
  scale = 1,
  enterDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - enterDelay,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const enterY = interpolate(enterProgress, [0, 1], [65, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterOpacity = interpolate(enterProgress, [0, 0.6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin(frame * 0.06) * 5;

  // Find active screen (latest screen whose startFrame <= frame)
  let activeIndex = 0;
  for (let i = 0; i < screens.length; i++) {
    if (frame >= screens[i].startFrame) {
      activeIndex = i;
    }
  }
  const activeScreen = screens[activeIndex];
  const prevScreen = activeIndex > 0 ? screens[activeIndex - 1] : null;
  const elapsedInActive = frame - activeScreen.startFrame;

  const badgeSpring = spring({
    frame: elapsedInActive - 3,
    fps,
    config: { damping: 15, stiffness: 160 },
  });

  const bezelWidth = 586;
  const bezelHeight = 1246;
  const screenWidth = 554;
  const screenHeight = 1198;

  const renderScreenLayer = (
    item: PhoneScreenItem,
    isEntering: boolean,
    transitionFrames: number
  ) => {
    const tType = item.transition ?? "fade";
    const tProg = interpolate(
      elapsedInActive,
      [0, transitionFrames],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );

    let opacity = 1;
    let translateX = 0;
    let translateY = 0;

    if (isEntering && activeIndex > 0) {
      if (tType === "fade") {
        opacity = tProg;
      } else if (tType === "slide-up") {
        translateY = interpolate(tProg, [0, 1], [screenHeight * 0.28, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        opacity = interpolate(tProg, [0, 0.5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      } else if (tType === "slide-left") {
        translateX = interpolate(tProg, [0, 1], [screenWidth * 0.45, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        opacity = interpolate(tProg, [0, 0.4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      } else if (tType === "flash") {
        opacity = interpolate(tProg, [0, 0.35], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
    }

    return (
      <div
        key={`${item.src}-${item.startFrame}`}
        style={{
          position: "absolute",
          inset: 0,
          opacity,
          transform: `translate(${translateX}px, ${translateY}px)`,
        }}
      >
        <Img
          src={staticFile(item.src)}
          style={{
            width: screenWidth,
            height: screenHeight,
            objectFit: "cover",
            display: "block",
          }}
        />
        {item.glowPulse && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: `radial-gradient(circle at 50% 42%, rgba(217,70,239,${
                0.28 + 0.24 * Math.sin(frame * 0.14)
              }) 0%, rgba(123,31,162,${
                0.2 + 0.18 * Math.cos(frame * 0.14)
              }) 55%, rgba(20,8,29,0.25) 100%)`,
              mixBlendMode: "multiply",
            }}
          />
        )}
      </div>
    );
  };

  return (
    <div
      style={{
        position: "relative",
        width: bezelWidth,
        height: bezelHeight,
        opacity: enterOpacity,
        transform: `translateY(${enterY + floatY}px) scale(${scale}) rotate(${tiltDeg}deg)`,
        transformOrigin: "center center",
      }}
    >
      {/* Side hardware buttons for realistic phone silhouette */}
      <div
        style={{
          position: "absolute",
          left: -5,
          top: 210,
          width: 5,
          height: 68,
          borderRadius: "4px 0 0 4px",
          background: "#2A223A",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -5,
          top: 296,
          width: 5,
          height: 68,
          borderRadius: "4px 0 0 4px",
          background: "#2A223A",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -5,
          top: 250,
          width: 5,
          height: 98,
          borderRadius: "0 4px 4px 0",
          background: "#2A223A",
        }}
      />

      {/* Outer phone chassis */}
      <div
        style={{
          width: bezelWidth,
          height: bezelHeight,
          borderRadius: 52,
          background: COLORS.bezel,
          border: `2.5px solid ${COLORS.bezelRim}`,
          boxShadow:
            "0 36px 90px rgba(0, 0, 0, 0.72), 0 0 55px rgba(176, 38, 158, 0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Inner 390:844 phone screen */}
        <div
          style={{
            position: "relative",
            width: screenWidth,
            height: screenHeight,
            borderRadius: 38,
            overflow: "hidden",
            background: "#0B0710",
          }}
        >
          {prevScreen &&
            elapsedInActive < 14 &&
            renderScreenLayer(prevScreen, false, 12)}
          {renderScreenLayer(activeScreen, true, 12)}

          {/* Theme flash sheen */}
          {activeIndex > 0 &&
            activeScreen.transition === "flash" &&
            elapsedInActive < 10 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "#FFFFFF",
                  opacity: interpolate(elapsedInActive, [0, 10], [0.42, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  pointerEvents: "none",
                }}
              />
            )}

          {/* Tap ripple indicators */}
          {taps.map((tap, idx) => {
            const dt = frame - tap.frame;
            if (dt < 0 || dt > 26) return null;
            const ringScale = interpolate(dt, [0, 24], [0.2, 2.2], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const ringOpacity = interpolate(dt, [0, 6, 24], [0, 0.95, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: `${tap.xPct}%`,
                  top: `${tap.yPct}%`,
                  width: 58,
                  height: 58,
                  marginLeft: -29,
                  marginTop: -29,
                  borderRadius: "50%",
                  border: `4px solid ${COLORS.orchid}`,
                  background: "rgba(217, 70, 239, 0.25)",
                  opacity: ringOpacity,
                  transform: `scale(${ringScale})`,
                  pointerEvents: "none",
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Floating context badge on bezel top-right */}
      {activeScreen.badge && (
        <div
          style={{
            position: "absolute",
            top: -16,
            right: -28,
            padding: "10px 20px",
            borderRadius: 999,
            background: "linear-gradient(135deg, #B0269E 0%, #7B1FA2 100%)",
            border: "1.5px solid rgba(255,255,255,0.3)",
            boxShadow: "0 12px 30px rgba(0,0,0,0.45)",
            color: "#FFFFFF",
            fontFamily: FONT_FAMILY,
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: "0.02em",
            opacity: interpolate(badgeSpring, [0, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `scale(${interpolate(badgeSpring, [0, 1], [0.8, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
          }}
        >
          {activeScreen.badge}
        </div>
      )}
    </div>
  );
};
