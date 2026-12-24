import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { dur, from, type SceneKey } from "./timeline";
import { CAMERA, Dot, LightStage, ramp, Ring } from "./kit";
import {
  BankingScene, BrandScene, CompliantScene, EndCard, FinaleScene, FormationScene,
  FoundersScene, GrowingScene, HookScene, PenaltiesScene, WedoScene,
} from "./scenes";

/** Light bridge: the one dot travels across and ripples, advancing to the next beat (no theme switch). */
const FlipTransition = () => {
  const f = useCurrentFrame();
  // dot zips from the formation card corner down-right to where "compliant" enters
  const x = interpolate(ramp(f, 2, 18, CAMERA), [0, 1], [178, 820]);
  const y = interpolate(ramp(f, 2, 18, CAMERA), [0, 1], [540, 742]);
  return (
    <LightStage>
      <Ring x={x} y={y} r0={30} grow={160} p={ramp(f, 4, 24)} weight={2.5} />
      <Ring x={x} y={y} r0={30} grow={90} p={ramp(f, 10, 20)} weight={2} />
      <Dot x={x} y={y} r={22} />
    </LightStage>
  );
};

const Scene = ({ k, children }: { k: SceneKey; children: React.ReactNode }) => (
  <Sequence from={from(k)} durationInFrames={dur(k)} layout="none">{children}</Sequence>
);

export const Hoptex = () => (
  <AbsoluteFill style={{ background: "#09070C" }}>
    <Audio src={staticFile("hoptex-beat.wav")} />
    <Scene k="hook"><HookScene len={dur("hook")} /></Scene>
    <Scene k="brand"><BrandScene len={dur("brand")} /></Scene>
    <Scene k="wedo"><WedoScene len={dur("wedo")} /></Scene>
    <Scene k="formation"><FormationScene len={dur("formation")} /></Scene>
    <Scene k="flip"><FlipTransition /></Scene>
    <Scene k="compliant"><CompliantScene len={dur("compliant")} /></Scene>
    <Scene k="penalties"><PenaltiesScene len={dur("penalties")} /></Scene>
    <Scene k="banking"><BankingScene len={dur("banking")} /></Scene>
    <Scene k="founders"><FoundersScene len={dur("founders")} /></Scene>
    <Scene k="growing"><GrowingScene len={dur("growing")} /></Scene>
    <Scene k="finale"><FinaleScene len={dur("finale")} /></Scene>
    <Scene k="endcard"><EndCard len={dur("endcard")} /></Scene>
  </AbsoluteFill>
);
