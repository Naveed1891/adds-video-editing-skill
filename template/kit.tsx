import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame } from "remotion";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { FPS } from "./timeline";

export const POPPINS = loadPoppins("normal", { weights: ["500", "600", "700", "800", "900"], subsets: ["latin"] }).fontFamily;

/* ---------- palette ---------- */
export const INK = "#0B0710";
export const GREY = "#9A93A1";
export const SUB = "#8E8796";
export const PURPLE = "#8F12B4";
export const BLUE = "#1E8AC6";
export const GOLD = "#FFB400";
export const ORANGE = "#FA4616";
export const PURPLE_GRAD = "linear-gradient(145deg, #C438ED 0%, #9A12BE 48%, #6C058A 100%)";
export const ORANGE_GRAD = "linear-gradient(145deg, #FF7A3D 0%, #FA4616 55%, #D62E05 100%)";

/* ---------- easings + timing ---------- */
export const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const CAMERA = Easing.bezier(0.65, 0, 0.15, 1);

export const ramp = (frame: number, start: number, length: number, easing: (n: number) => number = EXPO) =>
  interpolate(frame, [start, start + length], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

export const pop = (frame: number, start: number, damping = 16, stiffness = 170) =>
  spring({ frame: frame - start, fps: FPS, config: { damping, stiffness, mass: 0.85 } });

export const pulse = (frame: number, at: number, attack = 2, release = 12) =>
  interpolate(frame, [at, at + attack, at + attack + release], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });

export const reveal = (frame: number, start: number, length = 7, rise = 24, out?: number): CSSProperties => {
  const p = ramp(frame, start, length);
  const q = out === undefined ? 0 : ramp(frame, out - 5, 5, Easing.in(Easing.quad));
  const blur = (1 - p) * 10 + q * 9;
  return { opacity: p * (1 - q), filter: blur > 0.15 ? `blur(${blur}px)` : "none", transform: `translateY(${(1 - p) * rise - q * 16}px)` };
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------- backgrounds (clean, with a subtle live drift so nothing is static) ---------- */
const Drift = ({ children, amp = 1 }: { children?: ReactNode; amp?: number }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: `scale(${1 + f * 0.00035 * amp}) translateY(${-f * 0.05 * amp}px)`, transformOrigin: "50% 42%" }}>{children}</AbsoluteFill>;
};

const Vignette = ({ dark = false }: { dark?: boolean }) => (
  <AbsoluteFill style={{ pointerEvents: "none", background: dark ? "radial-gradient(ellipse 80% 62% at 50% 44%, transparent 52%, rgba(20,2,30,0.35) 100%)" : "radial-gradient(ellipse 84% 66% at 50% 44%, transparent 60%, rgba(60,30,80,0.06) 100%)" }} />
);

export const LightStage = ({ children, tint = false }: { children?: ReactNode; tint?: boolean }) => (
  <AbsoluteFill style={{ background: tint ? "linear-gradient(176deg, #ECE6F4 0%, #F4EFFA 40%, #FBF9FE 100%)" : "linear-gradient(177deg, #DEDBE4 0%, #EFEDF1 14%, #FCFBFD 42%, #FCFBFD 60%, #EFECF1 86%, #DAD7E0 100%)", overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 64% 40% at 50% 40%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 72%)" }} />
    <Drift>{children}</Drift>
    <Vignette />
  </AbsoluteFill>
);

export const PurpleStage = ({ children }: { children?: ReactNode }) => (
  <AbsoluteFill style={{ background: "linear-gradient(162deg, #4C0668 0%, #7A0C9E 46%, #9A12BE 78%, #B41EC8 100%)", overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 46% at 50% 36%, rgba(255,180,255,0.22) 0%, rgba(255,255,255,0) 68%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(30,10,45,0.5) 0%, rgba(0,0,0,0) 60%)" }} />
    <Drift>{children}</Drift>
    <Vignette dark />
  </AbsoluteFill>
);

/* ---------- the one dot (flat, crisp, consistent purple) ---------- */
export const Dot = ({ x, y, r = 22, opacity = 1, onPurple = false }: { x: number; y: number; r?: number; opacity?: number; onPurple?: boolean }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity, background: onPurple ? "radial-gradient(circle at 40% 36%, #FFFFFF 0%, #FBE6FF 55%, #E9B6FF 100%)" : "radial-gradient(circle at 40% 36%, #C457EE 0%, #9A12BE 60%, #6C058A 100%)", boxShadow: onPurple ? "0 2px 10px rgba(0,0,0,0.2)" : "0 3px 10px rgba(140,10,180,0.3)" }} />
);

export const Ring = ({ x, y, r0 = 40, grow = 70, p, color, weight = 2 }: { x: number; y: number; r0?: number; grow?: number; p: number; color?: string; weight?: number }) => {
  if (p <= 0 || p >= 1) return null;
  const r = r0 + grow * p;
  return <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `${weight}px solid ${color ?? "rgba(150,18,190,0.38)"}`, opacity: (1 - p) * 0.8, boxSizing: "border-box" }} />;
};

/* ---------- Figma-style selection box (wraps its content, so it always fits) ---------- */
type Corner = "tl" | "tr" | "bl" | "br";
export const SelectionBox = ({ t, pad = 18, color = PURPLE, tint = PURPLE, dot, children }: { t: number; pad?: number; color?: string; tint?: string; dot?: Corner; children: ReactNode }) => {
  const frame = useCurrentFrame();
  const p = ramp(frame, t, 11, CAMERA);
  const hs = 16;
  const wipe = `inset(0 ${(1 - p) * 100}% 0 0)`;
  const tintRGB = tint === ORANGE ? "250,70,22" : "150,18,190";
  const handle = (pos: CSSProperties): CSSProperties => ({ position: "absolute", width: hs, height: hs, background: "#fff", border: `3px solid ${color}`, borderRadius: 2, boxSizing: "border-box", ...pos });
  const e = pad + hs / 2;
  const dr = 22;
  const dotPos: Record<Corner, CSSProperties> = {
    tl: { left: -(pad + dr), top: -(pad + dr) },
    tr: { right: -(pad + dr), top: -(pad + dr) },
    bl: { left: -(pad + dr), bottom: -(pad + dr) },
    br: { right: -(pad + dr), bottom: -(pad + dr) },
  };
  return (
    <span style={{ position: "relative", display: "inline-block", lineHeight: 0 }}>
      {p > 0.02 && <span style={{ position: "absolute", inset: -pad, background: `rgba(${tintRGB},0.06)`, clipPath: wipe, pointerEvents: "none" }} />}
      {children}
      {p > 0.02 && (
        <>
          <span style={{ position: "absolute", inset: -pad, border: `2.5px solid ${color}`, clipPath: wipe, pointerEvents: "none", boxSizing: "border-box" }} />
          {p > 0.55 && (
            <>
              <span style={handle({ left: -e, top: -e })} />
              <span style={handle({ right: -e, top: -e })} />
              <span style={handle({ left: -e, bottom: -e })} />
              <span style={handle({ right: -e, bottom: -e })} />
              <span style={handle({ left: "50%", top: -e, marginLeft: -hs / 2 })} />
              <span style={handle({ left: "50%", bottom: -e, marginLeft: -hs / 2 })} />
              <span style={handle({ top: "50%", left: -e, marginTop: -hs / 2 })} />
              <span style={handle({ top: "50%", right: -e, marginTop: -hs / 2 })} />
            </>
          )}
          {dot && (
            <span style={{ position: "absolute", width: dr * 2, height: dr * 2, ...dotPos[dot] }}><Dot x={dr} y={dr} r={dr} /></span>
          )}
        </>
      )}
    </span>
  );
};

/* ---------- pill ---------- */
export const Pill = ({ t, children, color = "purple", style }: { t: number; children: ReactNode; color?: "orange" | "purple"; style?: CSSProperties }) => {
  const frame = useCurrentFrame();
  const s = pop(frame, t, 15, 220);
  if (s <= 0.01) return null;
  return (
    <div style={{ display: "inline-flex", alignItems: "center", padding: "12px 26px 14px", borderRadius: 14, background: color === "orange" ? ORANGE_GRAD : PURPLE_GRAD, color: "#fff", fontFamily: POPPINS, fontWeight: 800, fontSize: 38, letterSpacing: "0", transform: `scale(${s})`, boxShadow: `0 10px 24px ${color === "orange" ? "rgba(250,70,22,0.3)" : "rgba(140,10,180,0.32)"}`, whiteSpace: "nowrap", ...style }}>{children}</div>
  );
};

/* ---------- type ---------- */
/** Big heavy keyword; each letter rises out of a mask, staggered. Shrinks to content (inline-flex). */
export const RiseText = ({ text, t, size, color = INK, weight = 900, stagger = 1.0, style }: { text: string; t: number; size: number; color?: string; weight?: number; stagger?: number; style?: CSSProperties }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "inline-flex", whiteSpace: "nowrap", fontFamily: POPPINS, fontWeight: weight, fontSize: size, letterSpacing: "-0.05em", lineHeight: 1.0, color, ...style }}>
      {text.split("").map((c, i) => {
        const p = ramp(frame, t + i * stagger, 12);
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", padding: "0.1em 0.014em 0.16em", margin: "-0.1em 0 -0.16em" }}>
            <span style={{ display: "inline-block", whiteSpace: "pre", transform: `translateY(${(1 - p) * 116}%)` }}>{c === " " ? "\u00A0" : c}</span>
          </span>
        );
      })}
    </div>
  );
};

export const FadeRise = ({ children, t, size, color, weight = 600, out, style }: { children: ReactNode; t: number; size: number; color: string; weight?: number; out?: number; style?: CSSProperties }) => {
  const frame = useCurrentFrame();
  return <div style={{ fontFamily: POPPINS, fontWeight: weight, fontSize: size, letterSpacing: "-0.01em", color, whiteSpace: "nowrap", ...reveal(frame, t, 9, 16, out), ...style }}>{children}</div>;
};

export const Center = ({ y, children, style }: { y: number; children: ReactNode; style?: CSSProperties }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", ...style }}>{children}</div>
);

/* ---------- rating stars ---------- */
export const Stars = ({ t, size = 56, color = GOLD }: { t: number; size?: number; color?: string }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "inline-flex", gap: size * 0.14 }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const s = pop(frame, t + i * 2, 13, 240);
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{ transform: `scale(${s})` }}>
            <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01z" fill={color} />
          </svg>
        );
      })}
    </div>
  );
};

/** accreditation chip: white rounded tag with a tick + label. */
export const Badge = ({ t, label, index = 0 }: { t: number; label: string; index?: number }) => {
  const frame = useCurrentFrame();
  const p = pop(frame, t + index * 4, 15, 210);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "16px 26px", borderRadius: 16, background: "#fff", border: "1px solid #ECE9F1", boxShadow: "0 10px 24px rgba(40,10,60,0.07)", transform: `scale(${p})`, opacity: Math.min(1, p * 1.4) }}>
      <span style={{ width: 30, height: 30, borderRadius: "50%", background: PURPLE_GRAD, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg viewBox="0 0 24 24" width={18} height={18}><path d="M6 12.5l3.6 3.6L17.4 8" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      <span style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 38, color: "#3A3442", whiteSpace: "nowrap" }}>{label}</span>
    </div>
  );
};
