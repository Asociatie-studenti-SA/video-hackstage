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
    config: { damping: 18, stiffness: 140 },
  });

  const enterY = Math.round(
    interpolate(enterProgress, [0, 1], [48, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const enterOpacity = interpolate(enterProgress, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
    frame: elapsedInActive - 2,
    fps,
    config: { damping: 16, stiffness: 170 },
  });

  const bezelWidth = 586;
  const bezelHeight = 1246;
  const screenWidth = 554;
  const screenHeight = 1198;
  const transitionFrames = 10;

  const renderScreenLayer = (
    item: PhoneScreenItem,
    isEntering: boolean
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

    if (activeIndex > 0) {
      if (isEntering) {
        if (tType === "fade") {
          opacity = tProg;
        } else if (tType === "slide-up") {
          translateY = Math.round(
            interpolate(tProg, [0, 1], [screenHeight * 0.22, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          );
          opacity = interpolate(tProg, [0, 0.35], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
        } else if (tType === "slide-left") {
          translateX = Math.round(
            interpolate(tProg, [0, 1], [screenWidth, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          );
        } else if (tType === "flash") {
          opacity = interpolate(tProg, [0, 0.35], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
        }
      } else {
        // Exiting layer cleanly slides or fades out so cards never ghost-stack
        if (tType === "fade") {
          opacity = 1 - tProg;
        } else if (tType === "slide-up") {
          opacity = interpolate(tProg, [0, 0.6], [1, 0.25], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
        } else if (tType === "slide-left") {
          translateX = Math.round(
            interpolate(tProg, [0, 1], [0, -screenWidth], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          );
        }
      }
    }

    return (
      <div
        key={`${item.src}-${item.startFrame}-${isEntering ? "in" : "out"}`}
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
                0.24 + 0.18 * Math.sin(frame * 0.14)
              }) 0%, rgba(123,31,162,${
                0.18 + 0.14 * Math.cos(frame * 0.14)
              }) 55%, rgba(20,8,29,0.22) 100%)`,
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
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: enterOpacity,
        transform: `translateY(${enterY}px)`,
      }}
    >
      {/* Dedicated badge row cleanly above the phone bezel (no corner/edge overlap) */}
      <div
        style={{
          height: 44,
          marginBottom: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {activeScreen.badge && (
          <div
            style={{
              padding: "9px 22px",
              borderRadius: 999,
              background: "linear-gradient(135deg, #A22292 0%, #6D1B8F 100%)",
              border: "1.5px solid #D97BE8",
              boxShadow: "0 8px 20px rgba(0,0,0,0.38)",
              color: "#FFFFFF",
              fontFamily: FONT_FAMILY,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.02em",
              opacity: interpolate(badgeSpring, [0, 1], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(badgeSpring, [0, 1], [0.88, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })})`,
            }}
          >
            {activeScreen.badge}
          </div>
        )}
      </div>

      {/* Scaled phone frame */}
      <div
        style={{
          position: "relative",
          width: bezelWidth * scale,
          height: bezelHeight * scale,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "relative",
            width: bezelWidth,
            height: bezelHeight,
            transform: `scale(${scale}) rotate(${tiltDeg}deg)`,
            transformOrigin: "center center",
          }}
        >
          {/* Side hardware buttons */}
          <div
            style={{
              position: "absolute",
              left: -5,
              top: 210,
              width: 5,
              height: 68,
              borderRadius: "4px 0 0 4px",
              background: "#322846",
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
              background: "#322846",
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
              background: "#322846",
            }}
          />

          {/* Outer phone chassis */}
          <div
            style={{
              width: bezelWidth,
              height: bezelHeight,
              borderRadius: 52,
              background: COLORS.bezel,
              border: "2.5px solid #352B4A",
              boxShadow: "0 28px 64px rgba(0, 0, 0, 0.58)",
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
                elapsedInActive < transitionFrames &&
                renderScreenLayer(prevScreen, false)}
              {renderScreenLayer(activeScreen, true)}

              {/* Theme flash sheen */}
              {activeIndex > 0 &&
                activeScreen.transition === "flash" &&
                elapsedInActive < 10 && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "#FFFFFF",
                      opacity: interpolate(elapsedInActive, [0, 10], [0.35, 0], {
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
        </div>
      </div>
    </div>
  );
};
