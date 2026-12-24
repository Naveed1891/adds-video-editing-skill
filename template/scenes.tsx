import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  Badge, BLUE, CAMERA, Center, Dot, EXPO, FadeRise, GOLD, GREY, INK, LightStage, POPPINS,
  Pill, pop, PURPLE, PURPLE_GRAD, PurpleStage, ramp, reveal, Ring, RiseText, SelectionBox, Stars, SUB,
} from "./kit";

const W = 1080;
const CX = 540;

/* ============================================================= */

/** 0–3s · "10K+ / businesses worldwide" framed by a selection box, 2019→2027 pill. */
export const HookScene = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  const out = len;
  const year = Math.min(2027, Math.round(interpolate(f, [40, 78], [2019, 2027], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const settle = interpolate(ramp(f, 4, 16, EXPO), [0, 1], [1.06, 1]);
  return (
    <LightStage>
      <Center y={690} style={{ ...reveal(f, 0, 1, 0, out), gap: 48 }}>
        <div style={{ transform: `scale(${settle})` }}>
          <SelectionBox t={30} dot="tr" pad={28}>
            <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <RiseText text="10K+" t={4} size={236} />
              <RiseText text="businesses worldwide" t={12} size={74} weight={800} />
            </span>
          </SelectionBox>
        </div>
        <Pill t={44} color="purple">2019&nbsp;&rarr;&nbsp;{year}</Pill>
      </Center>
    </LightStage>
  );
};

/** 3–5.5s · tagline, then the HopeTex logo zooming out to settle. */
export const BrandScene = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  const out = len;
  const zoom = interpolate(ramp(f, 4, 22, EXPO), [0, 1], [1.2, 1]);
  const appear = ramp(f, 4, 16);
  return (
    <LightStage>
      <div style={{ ...reveal(f, 0, 1, 0, out), position: "absolute", inset: 0 }}>
        <Center y={720}><FadeRise t={0} size={54} color={GREY} weight={600} style={{ letterSpacing: "0.015em" }}>Authorised Companies&nbsp;House experts</FadeRise></Center>
        <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center", opacity: appear, transform: `scale(${zoom})`, transformOrigin: "center top" }}>
          <Img src={staticFile("hopetex-logo.png")} style={{ width: 900 }} />
        </div>
      </div>
    </LightStage>
  );
};

/** 5.5–7s · "we do / formations" + selection box. */
export const WedoScene = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  const out = len;
  return (
    <LightStage>
      <div style={{ ...reveal(f, 0, 1, 0, out), position: "absolute", left: 90, top: 800 }}>
        <FadeRise t={1} size={70} color={GREY} weight={600} style={{ marginBottom: 8 }}>we do</FadeRise>
        <SelectionBox t={10} dot="tl" pad={22}>
          <RiseText text="formations" t={6} size={142} />
        </SelectionBox>
      </div>
    </LightStage>
  );
};

/** 7–10s · formation project: a polished 'incorporation complete' card (no fabricated numbers). */
export const FormationScene = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  const out = len;
  return (
    <LightStage tint>
      <div style={{ ...reveal(f, 0, 1, 0, out), position: "absolute", inset: 0 }}>
        <div style={{ position: "absolute", top: 196, left: 76 }}>
          <FadeRise t={2} size={54} color={GREY} weight={600} style={{ marginBottom: 4 }}>we do</FadeRise>
          <RiseText text="formations" t={5} size={142} />
        </div>
        <FadeRise t={14} size={43} color={SUB} weight={600} style={{ position: "absolute", top: 440, left: 80 }}>Ltd &middot; LLP &middot; ACSP-authorised</FadeRise>

        <IncorpCard f={f} top={580} />
        <Dot x={178} y={560} r={18} />
        <Ring x={178} y={560} p={ramp(f, 20, 34)} />

        <div style={{ position: "absolute", top: 1230, left: 76 }}><RiseText text="Done in days" t={58} size={126} /></div>
        <FadeRise t={70} size={48} color={SUB} weight={600} style={{ position: "absolute", top: 1398, left: 82 }}>fast, official Companies&nbsp;House setup</FadeRise>
      </div>
    </LightStage>
  );
};

const IncorpCard = ({ f, top }: { f: number; top: number }) => {
  const p = pop(f, 16, 18, 150);
  return (
    <div style={{ position: "absolute", left: 150, top, width: 780, perspective: 1600 }}>
      <div style={{ borderRadius: 34, background: "#fff", border: "1px solid #ECE9F1", boxShadow: "0 32px 60px rgba(40,10,60,0.12)", padding: "42px 46px", boxSizing: "border-box", opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 60}px) rotateX(${(1 - p) * 16}deg) scale(${0.94 + p * 0.06})`, transformOrigin: "50% 0%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 62, height: 62, borderRadius: 16, background: PURPLE_GRAD, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Img src={staticFile("h-mark.png")} style={{ width: 46 }} />
            </div>
            <span style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 28, letterSpacing: "0.12em", color: "#B4AEBC" }}>COMPANIES&nbsp;HOUSE</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 24px 13px", borderRadius: 999, background: "#EAF8EE", opacity: ramp(f, 32, 8) }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: "#1DB954", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 24 24" width={15} height={15}><path d="M6 12.5l3.6 3.6L17.4 8" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <span style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 32, color: "#138A3C" }}>Registered</span>
          </div>
        </div>
        <div style={{ fontFamily: POPPINS, fontWeight: 900, fontSize: 60, color: INK, letterSpacing: "-0.035em", opacity: ramp(f, 24, 8) }}>Your&nbsp;Company&nbsp;Ltd</div>
        <div style={{ fontFamily: POPPINS, fontWeight: 600, fontSize: 36, color: SUB, marginTop: 10, opacity: ramp(f, 28, 8) }}>Incorporated at Companies&nbsp;House</div>
        <div style={{ height: 1, background: "#EFECF2", margin: "30px 0 26px" }} />
        <div style={{ display: "flex", gap: 16 }}>
          {["Name", "Director", "Address"].map((c, i) => {
            const cp = pop(f, 38 + i * 6, 15, 220);
            return (
              <div key={c} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 24px", borderRadius: 14, background: "#F6F2FA", opacity: Math.min(1, cp * 1.4), transform: `scale(${cp})` }}>
                <span style={{ width: 26, height: 26, borderRadius: "50%", background: PURPLE_GRAD, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <svg viewBox="0 0 24 24" width={16} height={16}><path d="M6 12.5l3.6 3.6L17.4 8" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <span style={{ fontFamily: POPPINS, fontWeight: 600, fontSize: 36, color: "#4A4452" }}>{c}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** 11–13s · "we keep you / compliant". */
export const CompliantScene = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  const out = len;
  const travel = interpolate(f, [12, 40], [250, 860], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <LightStage>
      <div style={{ ...reveal(f, 0, 1, 0, out), position: "absolute", left: 80, top: 826 }}>
        <FadeRise t={2} size={72} color={GREY} weight={600} style={{ marginBottom: 8 }}>we keep you</FadeRise>
        <RiseText text="compliant" t={8} size={160} />
      </div>
      <Ring x={travel} y={760} p={ramp(f, 12, 40)} />
      <Dot x={travel} y={760} r={22} />
    </LightStage>
  );
};

/** 13–16s · PROOF — purple contrast scene with real Trustpilot & Google ratings. */
export const PenaltiesScene = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  const out = len;
  return (
    <PurpleStage>
      <div style={{ ...reveal(f, 0, 1, 0, out), position: "absolute", inset: 0 }}>
        <Center y={170}><FadeRise t={2} size={56} color="rgba(255,255,255,0.72)" weight={600}>Rated</FadeRise></Center>
        <Center y={236}><RiseText text="excellent" t={5} size={150} color="#fff" /></Center>
        <RatingCard f={f} top={620} t={22} source="Trustpilot" score="4.8" reviews="23,658 reviews" />
        <RatingCard f={f} top={1050} t={34} source="Google" score="4.9" reviews="4,926 reviews" />
        <Center y={1560}><FadeRise t={48} size={46} color="rgba(255,255,255,0.8)" weight={700}>Trusted by 10,000+ businesses worldwide</FadeRise></Center>
      </div>
    </PurpleStage>
  );
};

const RatingCard = ({ f, top, t, source, score, reviews }: { f: number; top: number; t: number; source: string; score: string; reviews: string }) => {
  const p = pop(f, t, 17, 160);
  return (
    <div style={{ position: "absolute", left: 130, top, width: 820, borderRadius: 30, padding: "34px 44px", boxSizing: "border-box", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.28)", boxShadow: "0 30px 60px rgba(20,0,35,0.35)", opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 40}px) scale(${0.95 + p * 0.05})`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div>
        <div style={{ marginBottom: 14 }}><Stars t={t + 4} size={52} color={GOLD} /></div>
        <div style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 40, color: "#fff" }}>{source}</div>
        <div style={{ fontFamily: POPPINS, fontWeight: 600, fontSize: 32, color: "rgba(255,255,255,0.75)", marginTop: 4 }}>{reviews}</div>
      </div>
      <div style={{ fontFamily: POPPINS, fontWeight: 900, fontSize: 110, color: "#fff", letterSpacing: "-0.04em", lineHeight: 1 }}>{score}</div>
    </div>
  );
};

/** 16–19s · "banking & / payments" + multi-currency card (no money figures) + "Global". */
export const BankingScene = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  const out = len;
  return (
    <LightStage>
      <div style={{ ...reveal(f, 0, 1, 0, out), position: "absolute", inset: 0 }}>
        <div style={{ position: "absolute", top: 170, left: 76 }}>
          <FadeRise t={1} size={54} color={GREY} weight={600} style={{ marginBottom: 4 }}>banking &amp;</FadeRise>
          <RiseText text="payments" t={4} size={138} />
        </div>
        <FadeRise t={14} size={42} color={SUB} weight={600} style={{ position: "absolute", top: 428, left: 80 }}>UK account &middot; multi-currency &middot; merchant</FadeRise>
        <WalletCard f={f} top={580} />
        <Dot x={178} y={560} r={18} />
        <Ring x={178} y={560} p={ramp(f, 16, 32)} />
        <div style={{ position: "absolute", top: 1240, left: 76 }}><RiseText text="Go global" t={54} size={138} /></div>
        <FadeRise t={66} size={48} color={GREY} weight={600} style={{ position: "absolute", top: 1418, left: 82 }}>accept payments worldwide</FadeRise>
      </div>
    </LightStage>
  );
};

const WalletCard = ({ f, top }: { f: number; top: number }) => {
  const p = pop(f, 16, 18, 150);
  const rows = [
    { t: 30, cc: "GBP", name: "British Pound", c: "#9A12BE" },
    { t: 38, cc: "USD", name: "US Dollar", c: "#1E8AC6" },
    { t: 46, cc: "EUR", name: "Euro", c: "#E0699E" },
  ];
  return (
    <div style={{ position: "absolute", left: 150, top, width: 780, perspective: 1600 }}>
      <div style={{ borderRadius: 34, padding: "40px 46px", boxSizing: "border-box", opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 60}px) rotateX(${(1 - p) * 16}deg) scale(${0.94 + p * 0.06})`, transformOrigin: "50% 0%", background: "#fff", border: "1px solid #ECE9F1", boxShadow: "0 32px 60px rgba(40,10,60,0.12)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 26 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: PURPLE_GRAD, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Img src={staticFile("h-mark.png")} style={{ width: 40 }} />
          </div>
          <span style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 40, color: INK }}>One account, every currency</span>
        </div>
        {rows.map((r, i) => {
          const rp = ramp(f, r.t, 9);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, padding: "16px 0", opacity: rp, transform: `translateX(${(1 - rp) * 20}px)`, borderTop: i ? "1px solid #F1EEF5" : "none" }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: r.c, flexShrink: 0 }} />
              <span style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 44, color: INK, width: 130 }}>{r.cc}</span>
              <span style={{ fontFamily: POPPINS, fontWeight: 600, fontSize: 40, color: "#6A6472" }}>{r.name}</span>
              <span style={{ marginLeft: "auto", fontFamily: POPPINS, fontWeight: 700, fontSize: 30, color: "#138A3C", background: "#EAF8EE", padding: "8px 18px", borderRadius: 999 }}>Active</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 19–21s · ACCREDITATION — real regulatory badges (tinted contrast). */
export const FoundersScene = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  const out = len;
  const chips = ["Authorised ACSP", "HMRC AML", "ICO registered", "HMRC tax agent"];
  return (
    <LightStage tint>
      <div style={{ ...reveal(f, 0, 1, 0, out), position: "absolute", inset: 0 }}>
        <Center y={430}><FadeRise t={2} size={62} color={GREY} weight={600}>Regulated &amp;</FadeRise></Center>
        <Center y={512}><RiseText text="registered" t={6} size={150} /></Center>
        <div style={{ position: "absolute", left: 90, right: 90, top: 880, display: "flex", flexWrap: "wrap", gap: 28, justifyContent: "center" }}>
          {chips.map((c, i) => <Badge key={c} t={22} index={i} label={c} />)}
        </div>
      </div>
    </LightStage>
  );
};

/** 21–23s · dot-grid + "and growing" + trust line. */
export const GrowingScene = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  const out = len;
  const cols = 22, rows = 38, gapx = W / cols, gapy = 1920 / rows;
  const bandTop = 860, bandH = 170;
  return (
    <LightStage>
      <div style={{ ...reveal(f, 0, 1, 0, out), position: "absolute", inset: 0 }}>
        <AbsoluteFill>
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((_, c) => {
              const x = gapx * (c + 0.5), y = gapy * (r + 0.5);
              if (y > bandTop && y < bandTop + bandH && x > 140 && x < 940) return null;
              const d = Math.hypot(x - CX, y - 960) / 980;
              const a = ramp(f, 2 + d * 18, 10);
              const isPurple = r === 14 && c === 10;
              return <div key={`${r}-${c}`} style={{ position: "absolute", left: x - 6, top: y - 6, width: 12, height: 12, borderRadius: "50%", background: isPurple ? PURPLE : "#D7D2DE", opacity: a }} />;
            })
          )}
        </AbsoluteFill>
        <Center y={bandTop + 44}><RiseText text="and growing" t={20} size={116} /></Center>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1130, display: "flex", justifyContent: "center", ...reveal(f, 34, 9, 14) }}>
          <div style={{ background: "#fff", padding: "16px 34px", borderRadius: 14, border: "1px solid #ECE9F1", boxShadow: "0 12px 28px rgba(40,10,60,0.08)" }}>
            <span style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 40, color: "#4A4452", letterSpacing: "-0.01em" }}>Companies formed across the UK &amp; worldwide</span>
          </div>
        </div>
      </div>
    </LightStage>
  );
};

/** 23–29s · UK dot-map assembles, CTA builds. */
export const FinaleScene = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  const out = len;
  return (
    <LightStage>
      <div style={{ ...reveal(f, 0, 1, 0, out), position: "absolute", inset: 0 }}>
        <UKHalftone f={f} />
        <Center y={1070}><FadeRise t={40} size={52} color={GREY} weight={600}>Where ideas become companies.</FadeRise></Center>
        <Center y={1214}><RiseText text="Your company" t={66} size={112} /></Center>
        <Center y={1350}><RiseText text="starts here" t={78} size={112} /></Center>
      </div>
    </LightStage>
  );
};

const UKHalftone = ({ f }: { f: number }) => {
  const rev = ramp(f, 4, 44, CAMERA);
  const size = 700;
  const maskUrl = `url(${staticFile("uk.svg")})`;
  const rimGrad = `radial-gradient(circle at 50% 54%, #000 ${rev * 120}%, transparent ${rev * 120 + 12}%)`;
  return (
    <div style={{ position: "absolute", left: CX - size / 2, top: 140, width: size, height: size, WebkitMaskImage: maskUrl, maskImage: maskUrl, WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, #9A12BE 2.3px, transparent 2.9px)", backgroundSize: "16px 16px", WebkitMaskImage: rimGrad, maskImage: rimGrad }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle, ${BLUE} 2.3px, transparent 2.9px)`, backgroundSize: "16px 16px", opacity: 0.35 * ((Math.sin(f / 11) + 1) / 2), WebkitMaskImage: rimGrad, maskImage: rimGrad }} />
    </div>
  );
};

/** 29–31.2s · clean end-card: logo (above its slogan) + a real CTA (no URL). */
export const EndCard = ({ len }: { len: number }) => {
  const f = useCurrentFrame();
  return (
    <LightStage>
      <Center y={720} style={{ opacity: ramp(f, 2, 8), gap: 46 }}>
        <div style={{ transform: `scale(${interpolate(ramp(f, 2, 16, EXPO), [0, 1], [1.1, 1])})` }}>
          <Img src={staticFile("hopetex-logo.png")} style={{ width: 960 }} />
        </div>
        <div style={{ transform: `scale(${pop(f, 16, 15, 210)})` }}>
          <div style={{ fontFamily: POPPINS, fontWeight: 800, fontSize: 48, color: "#fff", background: PURPLE_GRAD, padding: "20px 46px 23px", borderRadius: 16, boxShadow: "0 16px 34px rgba(140,10,180,0.32)" }}>Start your company today</div>
        </div>
      </Center>
    </LightStage>
  );
};
