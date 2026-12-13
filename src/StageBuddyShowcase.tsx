import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FeatureScene } from "./components/FeatureScene";
import { IntroScene } from "./scenes/IntroScene";
import { LightShowScene } from "./scenes/LightShowScene";
import { OutroScene } from "./scenes/OutroScene";
import {
  COLORS,
  PILLAR_COLORS,
  TOTAL_FRAMES,
  TRANSITION_FRAMES,
} from "./theme";

export const StageBuddyShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  const audioVolume = interpolate(
    frame,
    [0, 0.6 * fps, TOTAL_FRAMES - 1.8 * fps, TOTAL_FRAMES],
    [0, 0.85, 0.85, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <>
      <Audio
        src={staticFile("audio/soundtrack.wav")}
        volume={audioVolume}
        durationInFrames={TOTAL_FRAMES}
      />

      <TransitionSeries>
        {/* 1. 00:00–00:04 | Intro / Hook (135f) */}
        <TransitionSeries.Sequence name="Intro" durationInFrames={135}>
          <IntroScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={t}
        />

        {/* 2. 00:04–00:11 | Feed & AI Clip Creator (225f) - starts at 120f (4.0s) */}
        <TransitionSeries.Sequence
          name="Feed & AI Creator"
          durationInFrames={225}
        >
          <FeatureScene
            pillarLabel="Pillar 1 · Community & Artist"
            stepLabel="01 / 08 · Viral AI Creator"
            title="AI Viral Trend Clip Studio"
            subtitle="AI templates generated from viral social media trends — record or auto-render in seconds."
            callouts={[
              "AI Viral Templates",
              "Category Filters",
              "5-Channel Export",
            ]}
            accentColor={PILLAR_COLORS.community}
            globalStartFrame={120}
            mode="phone"
            phoneScreens={[
              {
                src: "screenshots-v2/01-feed.png",
                startFrame: 0,
                badge: "Acasă · Feed",
              },
              {
                src: "screenshots-v2/02-create-trends.png",
                startFrame: 45,
                transition: "slide-left",
                badge: "AI Viral Trends",
              },
              {
                src: "screenshots-v2/03-create-scroll.png",
                startFrame: 105,
                transition: "slide-left",
                badge: "#2 & #3 Trends",
              },
              {
                src: "screenshots-v2/04-create-export.png",
                startFrame: 160,
                transition: "slide-up",
                badge: "JOB 102 Export",
              },
            ]}
            phoneTaps={[
              { xPct: 33, yPct: 4, frame: 36 },
              { xPct: 68, yPct: 50, frame: 150 },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={t}
        />

        {/* 3. 00:11–00:17 | Clasament (195f) - starts at 330f (11.0s) */}
        <TransitionSeries.Sequence name="Leaderboards" durationInFrames={195}>
          <FeatureScene
            pillarLabel="Pillar 1 · Community & Artist"
            stepLabel="02 / 08 · Leaderboards"
            title="Live Cross-Platform Rankings"
            subtitle="Real-time creator rankings across Instagram, TikTok, YouTube & Map Explorers."
            callouts={[
              "Azi · Săptămâna · Total",
              "IG · TikTok · YouTube",
              "Community Gamification",
            ]}
            accentColor={PILLAR_COLORS.community}
            globalStartFrame={330}
            mode="phone"
            phoneScreens={[
              {
                src: "screenshots-v2/05-rank-azi.png",
                startFrame: 0,
                badge: "Live Today",
              },
              {
                src: "screenshots-v2/06-rank-scroll.png",
                startFrame: 90,
                transition: "slide-left",
                badge: "Weekly Top Creators",
              },
            ]}
            phoneTaps={[{ xPct: 50, yPct: 20, frame: 78 }]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={t}
        />

        {/* 4. 00:17–00:23 | Colaborări Real Brands (195f) - starts at 510f (17.0s) */}
        <TransitionSeries.Sequence name="Brand Collabs" durationInFrames={195}>
          <FeatureScene
            pillarLabel="Pillar 1 · Community & Artist"
            stepLabel="03 / 08 · Monetization"
            title="Direct Real-Brand Collabs"
            subtitle="Paid-per-view campaigns from Banca Transilvania, Coca-Cola & eMAG with <500ms Bio-Code."
            callouts={[
              "<500ms Bio-Code Auth",
              "Up to 20€/10K Views",
              "Vision Escrow Payouts",
            ]}
            accentColor={PILLAR_COLORS.community}
            globalStartFrame={510}
            mode="phone"
            phoneScreens={[
              {
                src: "screenshots-v2/08-collabs-scroll.png",
                startFrame: 0,
                badge: "BT · Coca-Cola · eMAG",
              },
              {
                src: "screenshots-v2/09-collabs-detail.png",
                startFrame: 105,
                transition: "slide-up",
                badge: "Escrow & Vision",
              },
            ]}
            phoneTaps={[{ xPct: 72, yPct: 37, frame: 94 }]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={t}
        />

        {/* 5. 00:23–00:30 | Artist Stage (225f) - starts at 690f (23.0s) */}
        <TransitionSeries.Sequence name="Artist Stage" durationInFrames={225}>
          <FeatureScene
            pillarLabel="Pillar 1 · Community & Artist"
            stepLabel="04 / 08 · Live Stage"
            title="Live Stage, Vibe & Multi-Cam"
            subtitle="Vote Live Vibe during ALBERT NBN, browse top tracks, and switch dual stage cameras."
            callouts={[
              "Live Vibe Meter",
              "2-Cam Live Stream",
              "Sync to Light Show",
            ]}
            accentColor={PILLAR_COLORS.lightShow}
            globalStartFrame={690}
            mode="phone"
            phoneScreens={[
              {
                src: "screenshots-v2/10-stage-hero.png",
                startFrame: 0,
                badge: "ALBERT NBN · LIVE",
              },
              {
                src: "screenshots-v2/11-stage-tracks-cams.png",
                startFrame: 70,
                transition: "slide-left",
                badge: "Top Tracks & 2 Cams",
              },
              {
                src: "screenshots-v2/12-stage-cam-modal.png",
                startFrame: 130,
                transition: "slide-up",
                badge: "Camera Scenă Live",
              },
              {
                src: "screenshots-v2/10-stage-hero.png",
                startFrame: 175,
                transition: "fade",
                badge: "Launch Light Show!",
              },
            ]}
            phoneTaps={[{ xPct: 62, yPct: 30, frame: 192 }]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={t}
        />

        {/* 6. 00:30–00:42 | Light Show Creator WOW Moment (375f) - starts at 900f (30.0s DROP!) */}
        <TransitionSeries.Sequence
          name="Light Show Creator"
          durationInFrames={375}
        >
          <LightShowScene globalStartFrame={900} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={t}
        />

        {/* 7. 00:42–00:50 | Fog-of-War Map & Safety (255f) - starts at 1260f (42.0s) */}
        <TransitionSeries.Sequence
          name="Fog-of-War Map"
          durationInFrames={255}
        >
          <FeatureScene
            pillarLabel="Pillar 2 · Quality of Life"
            stepLabel="05 / 08 · Smart Map"
            title="Fog-of-War Map & Storm Mode"
            subtitle="Explore to unlock festival zones in real time, route on foot, find friends, and trigger shelter alerts."
            callouts={[
              "Fog-of-War Unlock",
              "Live Pedestrian Route",
              "Storm Mode & Friends",
            ]}
            accentColor={PILLAR_COLORS.qol}
            globalStartFrame={1260}
            mode="phone"
            phoneScreens={[
              {
                src: "screenshots-v2/18-map-fog-start.png",
                startFrame: 0,
                badge: "1% Fog-of-War",
              },
              {
                src: "screenshots-v2/19-map-fog-step1.png",
                startFrame: 52,
                transition: "fade",
                badge: "Unlocking Live...",
              },
              {
                src: "screenshots-v2/20-map-fog-unlocked.png",
                startFrame: 102,
                transition: "fade",
                badge: "6% Zone Unlocked!",
              },
              {
                src: "screenshots-v2/21-map-storm.png",
                startFrame: 155,
                transition: "fade",
                badge: "Storm Mode ON",
              },
              {
                src: "screenshots-v2/22-map-friends.png",
                startFrame: 205,
                transition: "slide-up",
                badge: "Live Friend Pins",
              },
            ]}
            phoneTaps={[
              { xPct: 24, yPct: 69, frame: 44 },
              { xPct: 16, yPct: 69, frame: 94 },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={t}
        />

        {/* 8. 00:50–00:57 | Mâncare & Cashless QR Pickup (225f) - starts at 1500f (50.0s) */}
        <TransitionSeries.Sequence name="Food & Cashless" durationInFrames={225}>
          <FeatureScene
            pillarLabel="Pillar 2 · Quality of Life"
            stepLabel="06 / 08 · Food & QR"
            title="Skip Lines with Cashless QR"
            subtitle="Order ahead from festival kitchens, pay by wristband, and pick up fast with offline QR."
            callouts={[
              "Queue Avoidance <8m",
              "Cashless Wristband",
              "Offline Pickup QR",
            ]}
            accentColor={PILLAR_COLORS.qol}
            globalStartFrame={1500}
            mode="phone"
            phoneScreens={[
              {
                src: "screenshots-v2/23-food-menu.png",
                startFrame: 0,
                badge: "Fast Stands <8m",
              },
              {
                src: "screenshots-v2/24-food-checkout.png",
                startFrame: 75,
                transition: "slide-up",
                badge: "Brățară Cashless",
              },
              {
                src: "screenshots-v2/25-food-qr.png",
                startFrame: 145,
                transition: "slide-up",
                badge: "Pickup QR #408",
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={t}
        />

        {/* 9. 00:57–01:06 | Admin & Ops Consoles (285f) - starts at 1710f (57.0s) */}
        <TransitionSeries.Sequence
          name="Admin & Ops Consoles"
          durationInFrames={285}
        >
          <FeatureScene
            pillarLabel="Pillar 2 · Organizer QoL"
            stepLabel="07 / 08 · Admin & Ops"
            title="Admin & Ops Command Consoles"
            subtitle="Full festival control in one place: offline routing, food safety, escrow audits, and moderation."
            callouts={[
              "<2ms Dijkstra Routing",
              "Food Safety ≤ 4.0 °C",
              "Escrow & WBT Moderation",
            ]}
            accentColor={COLORS.cyan}
            globalStartFrame={1710}
            mode="browser"
            browserScreens={[
              {
                src: "screenshots-v2/26-ops-venue.png",
                url: "stagebuddy.app/ops · Venue Bundle",
                startFrame: 0,
                badge: "Admin · Offline Map",
              },
              {
                src: "screenshots-v2/27-ops-food.png",
                url: "stagebuddy.app/ops · Food Safety",
                startFrame: 72,
                badge: "Cold-Chain ≤ 4.0°C",
              },
              {
                src: "screenshots-v2/28-ops-escrow.png",
                url: "stagebuddy.app/ops · Escrow Ledger",
                startFrame: 144,
                badge: "Vision Escrow Audit",
              },
              {
                src: "screenshots-v2/29-wbt-studio.png",
                url: "stagebuddy.app/studio · Swipe Deck",
                startFrame: 214,
                badge: "WBT Swipe Moderation",
              },
            ]}
            browserHighlights={[
              {
                icon: "🗺️",
                title: "Offline Venue & <2ms Dijkstra",
                detail:
                  "GeoJSON polygons, Z-5 safety pins & accessible routing.",
              },
              {
                icon: "❄️",
                title: "Food Safety & Anti-Sabotage",
                detail:
                  "Real-time vendor halts & ≤ 4.0 °C probe verification.",
              },
              {
                icon: "🛡️",
                title: "Escrow Audits & WBT Swipe",
                detail:
                  "SHA-256 brand payouts + AI-filtered artist clip curation.",
              },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={t} />

        {/* 10. 01:06–01:12 | Outro & CTA (180f) - starts at 1980f (66.0s), ends at 2160f (72.0s) */}
        <TransitionSeries.Sequence name="Outro" durationInFrames={180}>
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};
