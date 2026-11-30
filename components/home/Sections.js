"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, Float } from "../Motion";

/* ---------- Agency reward ---------- */
const steps = [
  { n: "01", icon: "👥", top: "Invite", value: "25", unit: "Hosts", note: "Bring 25 new hosts into your agency." },
  { n: "02", icon: "⏱️", top: "And work minimum", value: "10M", unit: "Coins", note: "Reach the target within the first 15 days." },
];

const rewards = [
  { src: "/assets/1783682477416.png", alt: "Coins reward", w: 843, h: 531, value: "500K", label: "Coins", grad: "from-[#ff0bff] to-[#9810b4]", glow: "rgba(255,11,255,0.55)" },
  { src: "/assets/1783683598242.png", alt: "USD reward", w: 688, h: 642, value: "$5", label: "USD", grad: "from-[#3339c8] to-[#0fb7ff]", glow: "rgba(15,183,255,0.55)" },
];

export function AgencyReward() {
  return (
    <section
      id="agency-rewards"
      aria-labelledby="agency-rewards-title"
      className="relative overflow-hidden bg-[#070826] bg-[radial-gradient(circle_at_50%_0%,rgba(152,16,180,0.35),transparent_45%),radial-gradient(circle_at_90%_90%,rgba(15,183,255,0.18),transparent_40%)] px-[clamp(20px,5vw,80px)] py-28 text-white max-[560px]:py-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_top,#000_25%,transparent_70%)]" />

      {/* Heading */}
      <div className="relative mx-auto max-w-200 text-center">
        <motion.div
          className="relative mx-auto h-24 w-24"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 140, damping: 12 }}
        >
          <motion.div className="neon-ring absolute -inset-2.5 rounded-full" animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} />
          <Image alt="Mizvo Live logo" width={512} height={512} className="neon-pulse relative h-24 w-24 rounded-full" src="/assets/mizvo-icon.png" />
        </motion.div>
        <Reveal as="p" y={16} delay={0.1} className="neon-text-cyan mt-8 text-xs font-black uppercase tracking-[0.3em] text-[#12c8ff]">
          Agency program
        </Reveal>
        <Reveal as="h2" delay={0.15} id="agency-rewards-title" className="mt-3 text-[clamp(38px,5.5vw,68px)] font-black uppercase leading-none tracking-tight">
          <span className="neon-text">New Agency </span>
          <span className="neon-gradient-text">Reward</span>
        </Reveal>
        <Reveal as="p" delay={0.2} className="mt-5 text-[17px] text-white/70">
          Complete two simple goals and unlock an extra bonus for your agency.
        </Reveal>
      </div>

      {/* Steps -> reward */}
      <div className="relative mx-auto mt-16 grid max-w-300 max-[560px]:mt-10 max-[560px]:gap-4 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-6 max-[960px]:grid-cols-1">
        {/* Requirements */}
        <Reveal x={-50} y={0} className="neon-box relative rounded-[28px] border border-[#12c8ff]/35 bg-white/4 p-5 backdrop-blur-xl sm:p-9">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#12c8ff]">Agency requirements</p>
          <div className="relative mt-8 grid gap-6">
            <span className="absolute bottom-10 left-7 top-10 w-0.5 bg-[linear-gradient(180deg,#ff0bff,#0fb7ff)] shadow-[0_0_10px_#ff0bff]" aria-hidden="true" />
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={0.15 + i * 0.15} x={-20} y={0} className="relative flex items-center gap-5 max-[560px]:gap-3">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,#ff0bff,#3339c8)] text-2xl shadow-[0_0_24px_rgba(255,11,255,0.55)]">
                  {s.icon}
                </span>
                <div className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-[#070826]/60 px-5 py-4">
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-white/50">
                    Step {s.n} · {s.top}
                  </p>
                  <p className="mt-1 flex items-baseline gap-2">
                    <strong className="neon-gradient-text text-[clamp(38px,4vw,52px)] font-black leading-none">{s.value}</strong>
                    <span className="text-lg font-black uppercase">{s.unit}</span>
                  </p>
                  <p className="mt-1.5 text-sm text-white/60">{s.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Connector */}
        <div className="grid place-items-center" aria-hidden="true">
          <motion.span
            className="flex h-16 w-16 items-center justify-center rounded-full border border-[#ff2bf1]/60 bg-[#070826] text-[#ff2bf1] shadow-[0_0_30px_rgba(255,43,241,0.55)] max-[960px]:rotate-90"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7 drop-shadow-[0_0_6px_#ff2bf1]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </motion.span>
        </div>

        {/* Reward */}
        <Reveal x={50} y={0} delay={0.1} className="relative rounded-[28px] bg-[linear-gradient(135deg,#ff0bff,#9810b4,#3339c8,#0fb7ff)] p-px shadow-[0_0_50px_rgba(255,11,255,0.3)]">
          <div className="relative h-full overflow-hidden rounded-[27px] bg-[#0b0b30] max-[560px]:p-5! bg-[radial-gradient(circle_at_50%_0%,rgba(255,11,255,0.25),transparent_55%)] p-7 sm:p-9">
            <Float className="pointer-events-none absolute right-6 top-5 text-3xl">🎁</Float>
            <p className="pr-10 text-xs font-black uppercase tracking-[0.25em] text-[#ff2bf1]">You will get extra reward</p>
            <div className="mt-7 grid grid-cols-2 gap-4">
              {rewards.map((r, i) => (
                <motion.div
                  key={r.label}
                  whileHover={{ y: -6 }}
                  className="relative flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 px-3 pb-5 pt-4 text-center"
                >
                  <motion.div
                    className="flex h-28 w-full items-center justify-center sm:h-36"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3.5, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Image alt={r.alt} width={r.w} height={r.h} className="h-full w-full object-contain" style={{ filter: `drop-shadow(0 0 18px ${r.glow})` }} src={r.src} />
                  </motion.div>
                  <strong className={`mt-3 bg-linear-to-r ${r.grad} bg-clip-text text-[clamp(40px,5vw,64px)] font-black leading-none text-transparent`} style={{ filter: `drop-shadow(0 0 12px ${r.glow})` }}>
                    {r.value}
                  </strong>
                  <span className="mt-2 rounded-full border border-white/15 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-white/80">{r.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Note */}
      <Reveal delay={0.1} className="relative mx-auto mt-8 flex max-w-300 flex-col items-center gap-4 rounded-full border border-[#ff2bf1]/40 bg-[linear-gradient(90deg,rgba(255,11,255,0.14),rgba(51,57,200,0.14),rgba(15,183,255,0.14))] px-6 py-4 text-center sm:flex-row sm:justify-center sm:text-left max-sm:rounded-3xl">
        <motion.span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#ff0bff,#3339c8)] text-xl shadow-[0_0_18px_rgba(255,11,255,0.6)]"
          animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2.5 }}
        >
          🔔
        </motion.span>
        <p className="text-base font-bold sm:text-lg">
          <span className="neon-text-pink text-[#ff2bf1]">Note: </span>
          This reward is only in your first month after joining Mizvo Live.
        </p>
      </Reveal>
      <p className="relative mt-8 text-center text-xs font-black uppercase tracking-[0.3em] text-white/50">
        ✦ Grow together, earn together ✦
      </p>
    </section>
  );
}
