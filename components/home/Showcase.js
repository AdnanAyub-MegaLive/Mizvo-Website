"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, Float, ease } from "../Motion";
import { PLAY_URL } from "./Hero";

function SectionTitle({ eyebrow, title, accent, children, center = true }) {
  return (
    <div className={center ? "mx-auto max-w-180 text-center" : "max-w-150"}>
      <Reveal as="p" y={16} className="neon-text-cyan text-xs font-black uppercase tracking-[0.3em] text-[#12c8ff]">
        {eyebrow}
      </Reveal>
      <Reveal as="h2" delay={0.08} className="mt-4 text-[clamp(36px,5vw,62px)] font-black leading-[1.02] tracking-tight">
        <span className="neon-text">{title} </span>
        <span className="neon-gradient-text">{accent}</span>
      </Reveal>
      {children && (
        <Reveal as="p" delay={0.16} className="mt-5 text-[17px] leading-[1.75] text-white/70">
          {children}
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Overview: bento grid ---------- */
const benefits = [
  ["🎁", "Various Live", "Find one to fit you or go live.", "#ff0bff"],
  ["📹", "Voice Live Streaming", "Listen or chat anywhere.", "#9810b4"],
  ["🧑", "Find New Friends", "Follow and chat if interested.", "#3339c8"],
  ["🥳", "Fun Party", "From strangers to friends.", "#0fb7ff"],
];
const stats = [
  ["24/7", "live rooms"],
  ["10M+", "possible friends"],
  ["4.9", "party energy"],
  ["100+", "gift effects"],
];

export function Overview() {
  return (
    <section id="overview" className="relative bg-[#070826] px-[clamp(20px,5vw,80px)] py-24 max-[560px]:py-16">
      <SectionTitle eyebrow="Why Mizvo" title="Your voice," accent="your stage.">
        Everything you need to hang out, go live and make real friends — all in one glowing app.
      </SectionTitle>

      <div className="mx-auto mt-14 grid max-w-300 grid-cols-4 gap-5 max-[960px]:grid-cols-2 max-[560px]:gap-3">
        {benefits.map(([icon, title, text, color], i) => (
          <Reveal
            as="article"
            key={title}
            delay={i * 0.1}
            whileHover={{ y: -8 }}
            className="neon-box group relative overflow-hidden rounded-3xl border border-white/10 bg-white/4 p-7 backdrop-blur-xl max-[560px]:rounded-2xl max-[560px]:p-4"
          >
            <span
              className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-80"
              style={{ background: color }}
            />
            <span
              className="relative grid h-14 w-14 place-items-center rounded-2xl text-3xl max-[560px]:h-11 max-[560px]:w-11 max-[560px]:rounded-xl max-[560px]:text-2xl"
              style={{ background: `linear-gradient(135deg, ${color}, #070826)`, boxShadow: `0 0 24px ${color}88` }}
            >
              {icon}
            </span>
            <h3 className="relative mt-6 text-lg font-black max-[560px]:mt-4 max-[560px]:text-[15px] max-[560px]:leading-tight">{title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-white/65 max-[560px]:text-xs">{text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal
        delay={0.2}
        className="mx-auto mt-5 grid max-w-300 grid-cols-4 overflow-hidden rounded-3xl border border-[#ff2bf1]/30 bg-[linear-gradient(90deg,rgba(255,11,255,0.12),rgba(51,57,200,0.12),rgba(15,183,255,0.12))] max-[760px]:grid-cols-2"
        aria-label="Mizvo Live highlights"
      >
        {stats.map(([value, label], i) => (
          <div key={label} className={`px-6 py-7 text-center ${i ? "border-l border-white/10 max-[760px]:[&:nth-child(3)]:border-l-0" : ""} max-[760px]:[&:nth-child(n+3)]:border-t`}>
            <strong className="neon-gradient-text block text-[clamp(34px,4vw,48px)] font-black leading-none">{value}</strong>
            <span className="mt-2 block text-xs font-extrabold uppercase tracking-[0.18em] text-white/60">{label}</span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/* ---------- Marquee strip ---------- */
const ticker = ["Voice Chat Party", "Send Gifts", "Discover Rooms", "Noble Privilege", "Go Live", "Make Friends", "Fun Party"];

export function Marquee() {
  const items = [...ticker, ...ticker];
  return (
    <div className="relative -rotate-1 overflow-hidden border-y border-[#ff2bf1]/40 bg-[linear-gradient(90deg,#ff0bff,#9810b4,#3339c8,#0fb7ff)] py-4 shadow-[0_0_40px_rgba(255,11,255,0.35)]">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-6 px-6 text-xl font-black uppercase tracking-wide text-white max-[560px]:gap-4 max-[560px]:px-4 max-[560px]:text-base">
            {t}
            <span className="text-[#070826]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Features: tabbed phone showcase ---------- */
const features = [
  ["Live rooms", "Voice Chat Party", "/assets/voice-party.png", "🎙️", "Jump into glowing voice rooms, meet new friends, and make every conversation feel like a celebration."],
  ["Gift magic", "Send Gifts", "/assets/send-gifts.png", "🎁", "Send love with show-stopping gifts, animated reactions, and bright moments that make friends smile."],
  ["Discovery", "Discover Chat Rooms", "/assets/chat-rooms.png", "🧭", "Millions of rooms are waiting for you, from casual hangouts to high-energy party stages."],
  ["VIP moments", "Noble Privilege", "/assets/noble-privilege.png", "👑", "Unlock rides, medals, frames, room cards, and VIP effects built for unforgettable entrances."],
];

export function Features() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % features.length), 5000);
    return () => clearTimeout(t);
  }, [active, paused]);

  const f = features[active];

  return (
    <section id="features" className="relative overflow-hidden bg-[#070826] bg-[radial-gradient(circle_at_80%_30%,rgba(51,57,200,0.35),transparent_40%),radial-gradient(circle_at_10%_80%,rgba(255,11,255,0.2),transparent_40%)] px-[clamp(20px,5vw,80px)] py-28 max-[560px]:py-16">
      <div className="mx-auto grid max-w-300 grid-cols-[minmax(0,1fr)_minmax(300px,0.9fr)] items-center gap-[clamp(24px,5vw,96px)] max-[960px]:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] max-[680px]:grid-cols-1">
        <div>
          <SectionTitle center={false} eyebrow="Features" title="Built for" accent="live energy." />
          <div className="mt-10 grid gap-3" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {features.map(([eyebrow, title, , icon, copy], i) => {
              const on = i === active;
              return (
                <button
                  key={title}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`relative overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-300 ${
                    on ? "border-[#ff2bf1]/60 bg-white/6" : "border-white/10 bg-transparent hover:bg-white/4"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="feature-glow"
                      className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_0_28px_rgba(255,43,241,0.35),inset_0_0_24px_rgba(51,57,200,0.25)]"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <div className="relative flex items-start gap-4">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl transition ${on ? "bg-[linear-gradient(135deg,#ff0bff,#3339c8)] shadow-[0_0_20px_rgba(255,11,255,0.6)]" : "bg-white/8"}`}>
                      {icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#12c8ff]">{eyebrow}</p>
                      <h3 className="mt-1 text-xl font-black">{title}</h3>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35 }}
                            className="overflow-hidden text-[15px] leading-relaxed text-white/70"
                          >
                            <span className="block pt-2">{copy}</span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  {on && !paused && (
                    <motion.span
                      key={`bar-${active}`}
                      className="absolute bottom-0 left-0 h-0.5 bg-[linear-gradient(90deg,#ff0bff,#0fb7ff)] shadow-[0_0_8px_#ff0bff]"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 5, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative grid min-h-150 place-items-center max-[960px]:min-h-130 max-[560px]:min-h-105">
          <div className="absolute aspect-square w-[min(100%,460px)] rounded-full bg-[radial-gradient(circle,rgba(255,11,255,0.35),rgba(51,57,200,0.2)_45%,transparent_70%)] blur-2xl" />
          <motion.div
            className="neon-ring absolute aspect-square w-[min(92%,440px)] rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={f[2]}
              className="relative z-10 w-[min(78%,360px)]"
              initial={{ opacity: 0, y: 40, rotateY: -25, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, rotateY: 25, scale: 0.92 }}
              transition={{ duration: 0.55, ease }}
              style={{ perspective: 1000 }}
            >
              <Image alt={f[1]} width={537} height={712} className="w-full drop-shadow-[0_0_40px_rgba(255,43,241,0.4)]" src={f[2]} />
            </motion.div>
          </AnimatePresence>
          <Float className="neon-box absolute left-2 top-14 z-20 grid h-16 w-16 place-items-center rounded-2xl border border-white/15 bg-[#070826]/70 text-3xl backdrop-blur-xl">
            {f[3]}
          </Float>
          <Float delay={0.5} duration={5} className="neon-box absolute bottom-16 right-2 z-20 grid h-16 w-16 place-items-center rounded-2xl border border-white/15 bg-[#070826]/70 text-3xl backdrop-blur-xl">
            💖
          </Float>
        </div>
      </div>
    </section>
  );
}

/* ---------- About: bento layout ---------- */
const values = [
  ["🌏", "Global community", "Meet people from around the world through voice.", "#0fb7ff"],
  ["🤝", "Real relationships", "Turn strangers into friends, one conversation at a time.", "#ff0bff"],
  ["✨", "Discover talent", "Find and support social talent shining on stage.", "#9810b4"],
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#070826] px-[clamp(20px,5vw,80px)] py-28 max-[560px]:py-16">
      <div className="aurora aurora-1 opacity-20!" />
      <div className="relative mx-auto max-w-300">
        <SectionTitle eyebrow="About us" title="Real voices," accent="real community.">
          Mizvo Live is a group voice chat app built for real human community, fun entertainment, and friendly online moments. Meet people through voice, build relationships, and discover social talent from around the world.
        </SectionTitle>

        <div className="mt-14 grid grid-cols-3 gap-5 max-[960px]:grid-cols-2 max-[680px]:grid-cols-1 max-[560px]:mt-10 max-[560px]:gap-4">
          {/* Map / office card */}
          <Reveal
            scale={0.95}
            className="relative col-span-2 row-span-3 overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#ff0bff,#9810b4,#3339c8,#0fb7ff)] p-px shadow-[0_0_40px_rgba(255,11,255,0.25)] max-[680px]:col-span-1"
          >
            <div className="relative flex h-full flex-col overflow-hidden rounded-[27px] bg-[#0b0b30]">
              <div className="relative min-h-60 flex-1 overflow-hidden">
                <Image alt="Hong Kong office and map" fill sizes="(max-width: 960px) 100vw, 66vw" className="object-cover transition-transform duration-700 hover:scale-105" src="/assets/hong-kong-map.png" />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(11,11,48,0.95))]" />
              </div>
              <div className="relative flex flex-wrap items-center justify-between gap-4 p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#ff0bff,#3339c8)] text-xl shadow-[0_0_20px_rgba(255,11,255,0.55)]">
                    📍
                    <span className="absolute -right-1 -top-1 flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#12c8ff]" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-[#12c8ff]" />
                    </span>
                  </span>
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#12c8ff]">Our home</p>
                    <p className="text-lg font-black">Hong Kong office</p>
                  </div>
                </div>
                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold text-white/80">Connecting voices worldwide</span>
              </div>
            </div>
          </Reveal>

          {/* Value cards */}
          {values.map(([icon, title, text, color], i) => (
            <Reveal
              key={title}
              x={40}
              y={0}
              delay={0.1 + i * 0.1}
              whileHover={{ x: -4 }}
              className="neon-box relative flex items-center gap-4 overflow-hidden rounded-3xl border border-white/10 bg-white/4 p-5 backdrop-blur-xl max-[960px]:col-span-1"
            >
              <span className="absolute -left-8 -top-8 h-24 w-24 rounded-full opacity-30 blur-2xl" style={{ background: color }} />
              <span
                className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-2xl"
                style={{ background: `linear-gradient(135deg, ${color}, #070826)`, boxShadow: `0 0 20px ${color}88` }}
              >
                {icon}
              </span>
              <div className="relative">
                <h3 className="font-black">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{text}</p>
              </div>
            </Reveal>
          ))}

          {/* Mission strip */}
          <Reveal
            delay={0.2}
            className="col-span-3 flex flex-col items-center gap-5 rounded-3xl border border-[#ff2bf1]/30 bg-[linear-gradient(90deg,rgba(255,11,255,0.12),rgba(51,57,200,0.12),rgba(15,183,255,0.12))] px-7 py-6 text-center sm:flex-row sm:text-left max-[960px]:col-span-2 max-[680px]:col-span-1"
          >
            <Image alt="" width={512} height={512} className="neon-pulse h-14 w-14 shrink-0 rounded-full" src="/assets/mizvo-icon.png" />
            <p className="flex-1 text-[clamp(18px,2.2vw,24px)] font-black leading-snug">
              <span className="neon-text">Our mission: </span>
              <span className="neon-gradient-text">give every voice a stage.</span>
            </p>
            <div className="flex -space-x-3">
              {["😎", "🥰", "🤩", "😄", "🎤"].map((e) => (
                <span key={e} className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#070826] bg-[linear-gradient(135deg,#ff2bf1,#3339c8)] text-lg">
                  {e}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Download CTA ---------- */
export function DownloadCTA() {
  return (
    <section className="relative bg-[#070826] px-[clamp(20px,5vw,80px)] pb-24 max-[560px]:pb-16">
      <Reveal
        scale={0.95}
        className="relative mx-auto max-w-300 overflow-hidden rounded-[36px] border border-[#ff2bf1]/40 bg-[radial-gradient(circle_at_15%_20%,rgba(255,11,255,0.45),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(15,183,255,0.4),transparent_45%),linear-gradient(135deg,#1a0b4a,#0b0b30)] px-8 py-16 text-center shadow-[0_0_60px_rgba(255,11,255,0.25)] max-[560px]:rounded-3xl max-[560px]:px-5 max-[560px]:py-12 sm:px-16"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[48px_48px]" />
        <Image alt="" width={512} height={512} className="neon-pulse relative mx-auto h-20 w-20 rounded-full" src="/assets/mizvo-icon.png" />
        <h2 className="relative mt-6 text-[clamp(32px,5vw,58px)] font-black leading-tight">
          <span className="neon-text">Ready to go </span>
          <span className="neon-gradient-text">live?</span>
        </h2>
        <p className="relative mx-auto mt-4 max-w-130 text-white/75">Download Mizvo Live and join the party — your next best friend is one voice room away.</p>
        <motion.a
          href={PLAY_URL}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="neon-btn relative mt-8 inline-flex min-h-14 items-center justify-center rounded-full px-10 text-sm font-black uppercase tracking-wider"
        >
          Download now
        </motion.a>
      </Reveal>
    </section>
  );
}
