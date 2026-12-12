import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { FeatureScene } from "./components/FeatureScene";
import { IntroScene } from "./scenes/IntroScene";
import { OutroScene } from "./scenes/OutroScene";
import { COLORS, TRANSITION_FRAMES } from "./theme";

export const StageBuddyShowcase: React.FC = () => {
  const t = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <TransitionSeries>
      {/* 1. Intro (120f) */}
      <TransitionSeries.Sequence name="Intro" durationInFrames={120}>
        <IntroScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={t} />

      {/* 2. Social Feed (165f) - starts at global frame 110 */}
      <TransitionSeries.Sequence name="Social Feed" durationInFrames={165}>
        <FeatureScene
          stepLabel="01 / 10 · Social Feed"
          title="Vertical Festival Feed"
          subtitle="Swipe 9:16 attendee clips, react live, and remix trending templates in one tap."
          callouts={[
            "9:16 Vertical Feed",
            "Live Likes & Comments",
            "1-Tap Template Remix",
          ]}
          accentColor={COLORS.orchid}
          globalStartFrame={110}
          mode="phone"
          phoneScreens={[
            {
              src: "screenshots/01-feed-1.png",
              startFrame: 0,
            },
            {
              src: "screenshots/02-feed-2.png",
              startFrame: 72,
              transition: "slide-up",
              badge: "Swipe Feed",
            },
          ]}
          phoneTaps={[{ xPct: 38, yPct: 82, frame: 118 }]}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={t}
      />

      {/* 3. Creator Studio (195f) - starts at 265 */}
      <TransitionSeries.Sequence name="Creator Studio" durationInFrames={195}>
        <FeatureScene
          stepLabel="02 / 10 · Creator Studio"
          title="AI-Assisted Video Creation"
          subtitle="Pick a trending template, record in the 9:16 viewfinder, and publish everywhere."
          callouts={[
            "Trending Templates",
            "3-Step Beat Render",
            "5-Channel Multi-Publish",
          ]}
          accentColor={COLORS.orchid}
          globalStartFrame={265}
          mode="phone"
          phoneScreens={[
            {
              src: "screenshots/03-create-templates.png",
              startFrame: 0,
              badge: "Templates",
            },
            {
              src: "screenshots/04-create-viewfinder.png",
              startFrame: 65,
              transition: "fade",
              badge: "9:16 Viewfinder",
            },
            {
              src: "screenshots/05-create-export.png",
              startFrame: 125,
              transition: "slide-up",
              badge: "JOB 102 Export",
            },
          ]}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={t} />

      {/* 4. Map, Storm Mode & Friends (210f) - starts at 450 */}
      <TransitionSeries.Sequence name="Map & Storm" durationInFrames={210}>
        <FeatureScene
          stepLabel="03 / 10 · Festival Map"
          title="Live Map, Storm Mode & Friends"
          subtitle="Navigate 8 festival zones, get instant shelter alerts, and share live friend pins."
          callouts={[
            "8 POI Zones & Routing",
            "Storm Shelter Alerts",
            "10-Min Friend Pins",
          ]}
          accentColor={COLORS.stormOrange}
          globalStartFrame={450}
          mode="phone"
          phoneScreens={[
            {
              src: "screenshots/06-map-default.png",
              startFrame: 0,
              badge: "8 Zones · 30%",
            },
            {
              src: "screenshots/07-map-storm.png",
              startFrame: 70,
              transition: "fade",
              badge: "Storm Mode ON",
            },
            {
              src: "screenshots/08-friends.png",
              startFrame: 140,
              transition: "slide-up",
              badge: "Prieteni Live",
            },
          ]}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={t}
      />

      {/* 5. Live Stage & Light Show (195f) - starts at 650 */}
      <TransitionSeries.Sequence name="Live Stage" durationInFrames={195}>
        <FeatureScene
          stepLabel="04 / 10 · Live Stage"
          title="Stage Sync & Safe Light Show"
          subtitle="Vote the live vibe, join epilepsy-safe crowd light shows, and switch stage cams."
          callouts={[
            "Live Vibe Voting",
            "Light Show ≤ 2.5 Hz",
            "Multi-Cam & Alerts",
          ]}
          accentColor={COLORS.emerald}
          globalStartFrame={650}
          mode="phone"
          phoneScreens={[
            {
              src: "screenshots/09-stage-live.png",
              startFrame: 0,
              badge: "LIVE NOW",
            },
            {
              src: "screenshots/10-stage-lightshow.png",
              startFrame: 70,
              transition: "fade",
              badge: "Gentle Glow 0.5 Hz",
              glowPulse: true,
            },
            {
              src: "screenshots/11-stage-livestream.png",
              startFrame: 130,
              transition: "fade",
              badge: "Stage Cam",
            },
          ]}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={t} />

      {/* 6. Leaderboards (150f) - starts at 835 */}
      <TransitionSeries.Sequence name="Leaderboards" durationInFrames={150}>
        <FeatureScene
          stepLabel="05 / 10 · Leaderboards"
          title="Cross-Platform Rankings"
          subtitle="Track top creators across 5 social networks plus gamified Map Explorers."
          callouts={[
            "5 Social Platforms",
            "Map Explorer Rank",
            "Views & Likes Sort",
          ]}
          accentColor={COLORS.orchid}
          globalStartFrame={835}
          mode="phone"
          phoneScreens={[
            {
              src: "screenshots/12-leaderboard-overview.png",
              startFrame: 0,
              badge: "6 Leaderboards",
            },
            {
              src: "screenshots/13-leaderboard-detail.png",
              startFrame: 75,
              transition: "slide-left",
              badge: "Top Clipuri",
            },
          ]}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={t}
      />

      {/* 7. Food Ordering & Vendor KDS (225f) - starts at 975 */}
      <TransitionSeries.Sequence name="Food & Vendor KDS" durationInFrames={225}>
        <FeatureScene
          stepLabel="06 / 10 · Food & KDS"
          title="Skip Lines & Cashless Pickup"
          subtitle="Spot fast <8m stands, pay by wristband, and redeem offline QR codes via Vendor KDS."
          callouts={[
            "<8m Queue Avoidance",
            "Cashless Wristband",
            "Offline QR + KDS",
          ]}
          accentColor={COLORS.emerald}
          globalStartFrame={975}
          mode="phone"
          phoneScreens={[
            {
              src: "screenshots/14-food-menu.png",
              startFrame: 0,
              badge: "-15% Offers",
            },
            {
              src: "screenshots/15-food-checkout.png",
              startFrame: 55,
              transition: "slide-up",
              badge: "Brățară Cashless",
            },
            {
              src: "screenshots/16-food-qr.png",
              startFrame: 112,
              transition: "fade",
              badge: "Pickup QR #408",
            },
            {
              src: "screenshots/17-vendor-kds.png",
              startFrame: 168,
              transition: "slide-left",
              badge: "Vendor KDS",
            },
          ]}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={t} />

      {/* 8. Brand Collabs & Vision Escrow (195f) - starts at 1190 */}
      <TransitionSeries.Sequence name="Brand Collabs" durationInFrames={195}>
        <FeatureScene
          stepLabel="07 / 10 · Brand Collabs"
          title="Verified Brand Campaigns"
          subtitle="Link YouTube via <500ms Bio-Code with DSA 18+ gates and automated Vision Escrow."
          callouts={[
            "<500ms Bio-Code Auth",
            "Legal #ad Lock",
            "Vision Escrow Payouts",
          ]}
          accentColor={COLORS.orchid}
          globalStartFrame={1190}
          mode="phone"
          phoneScreens={[
            {
              src: "screenshots/18-collabs-list.png",
              startFrame: 0,
              badge: "DSA Art. 28",
            },
            {
              src: "screenshots/19-collabs-detail.png",
              startFrame: 95,
              transition: "slide-up",
              badge: "Escrow & Vision",
            },
          ]}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={t}
      />

      {/* 9. Notifications, Themes & GDPR Privacy (165f) - starts at 1375 */}
      <TransitionSeries.Sequence name="Themes & Privacy" durationInFrames={165}>
        <FeatureScene
          stepLabel="08 / 10 · Personalization"
          title="3 Themes, Alerts & GDPR"
          subtitle="Filter live notifications, switch Plum, OLED, or Sunlight themes, and control privacy."
          callouts={[
            "3 Adaptive Themes",
            "Filtered Notifications",
            "GDPR Art. 17 & 25",
          ]}
          accentColor={COLORS.orchid}
          globalStartFrame={1375}
          mode="phone"
          phoneScreens={[
            {
              src: "screenshots/20-notifications.png",
              startFrame: 0,
              badge: "Notificări",
            },
            {
              src: "screenshots/21-settings-plum.png",
              startFrame: 46,
              transition: "slide-left",
              badge: "Plum Editorial",
            },
            {
              src: "screenshots/22-settings-oled.png",
              startFrame: 90,
              transition: "flash",
              badge: "Night OLED",
            },
            {
              src: "screenshots/23-settings-sunlight.png",
              startFrame: 126,
              transition: "flash",
              badge: "Sunlight Mode",
            },
          ]}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={t} />

      {/* 10. WBT Studio & Judge Mirror (195f) - starts at 1530 */}
      <TransitionSeries.Sequence name="WBT Studio & Judge" durationInFrames={195}>
        <FeatureScene
          stepLabel="09 / 10 · Creator Ops"
          title="WBT Studio & Judge Mirror"
          subtitle="Curate opt-in fan clips with artist swipe decks and mirror every tier live."
          callouts={[
            "Artist Swipe Deck",
            "Re-Cut Vibe Pipeline",
            "Live Judge Mirror",
          ]}
          accentColor={COLORS.orchid}
          globalStartFrame={1530}
          mode="browser"
          browserScreens={[
            {
              src: "screenshots/24-wbt-studio.png",
              url: "stagebuddy.app/studio",
              startFrame: 0,
            },
            {
              src: "screenshots/25-judge-mirror.png",
              url: "stagebuddy.app/demo",
              startFrame: 98,
            },
          ]}
          browserHighlights={[
            {
              icon: "🎬",
              title: "WBT & Artist Swipe Deck (/studio)",
              detail:
                "Filters Usability >= 78 & PR-clean clips with 1-swipe credit approval or Re-Cut Vibe.",
            },
            {
              icon: "📱",
              title: "Read-Only Judge Mirror (/demo)",
              detail:
                "Synchronized 5-step walkthrough + EAS Android .apk preview QR for instant evaluation.",
            },
            {
              icon: "⚡",
              title: "Role-Gated & Theme-Synced",
              detail:
                "Supports WBT Ops, Artist Manager, and Admin roles across RO/EN and 3 visual themes.",
            },
          ]}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={t}
      />

      {/* 11. Ops Console (150f) - starts at 1715 */}
      <TransitionSeries.Sequence name="Ops Console" durationInFrames={150}>
        <FeatureScene
          stepLabel="10 / 10 · Operations"
          title="Real-Time Ops Console"
          subtitle="Monitor offline venue routing, food safety temperatures, and escrow ledgers."
          callouts={[
            "<2ms Dijkstra Routing",
            "Food Safety ≤ 4.0 °C",
            "Escrow Audit Trail",
          ]}
          accentColor={COLORS.emerald}
          globalStartFrame={1715}
          mode="browser"
          browserScreens={[
            {
              src: "screenshots/26-ops-console.png",
              url: "stagebuddy.app/ops",
              startFrame: 0,
            },
          ]}
          browserHighlights={[
            {
              icon: "🗺️",
              title: "Offline Venue Bundle & Dijkstra (<2 ms)",
              detail:
                "GeoJSON zone polygons, Z-5 safety pins above fog, and accessible pedestrian routing.",
            },
            {
              icon: "❄️",
              title: "Food Safety & Anti-Sabotage",
              detail:
                "Live vendor stand halts and ≤ 4.0 °C cold-chain reset controls.",
            },
            {
              icon: "🛡️",
              title: "Escrow & Vision Audit",
              detail:
                "Tracks locked vs. settled RON campaign payouts with full audit traceability.",
            },
          ]}
        />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition presentation={fade()} timing={t} />

      {/* 12. Outro (135f) - starts at 1855, ends at 1990 */}
      <TransitionSeries.Sequence name="Outro" durationInFrames={135}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
