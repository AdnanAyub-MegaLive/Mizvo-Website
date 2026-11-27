"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, Float } from "../Motion";

/* ---------- Overview / benefits ---------- */
const benefits = [
  ["🎁", "Various Live", "Find one to fit you or go live."],
  ["📹", "Voice Live Streaming", "Listen or chat anywhere."],
  ["🧑", "Find New Friends", "Follow and chat if interested."],
  ["🥳", "Fun Party", "From strangers to friends."],
];

export function Overview() {
  return (
    <section
      id="overview"
      className="relative z-20 mx-auto -mt-18 grid max-w-260 grid-cols-4 gap-4.5 px-6 pb-16 max-[900px]:mt-7 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1 max-[560px]:px-4.5"
    >
      {benefits.map(([icon, title, text], i) => (
        <Reveal
          as="article"
          key={title}
          delay={i * 0.1}
          whileHover={{ y: -6 }}
          className="flex min-h-24 items-center gap-3.5 neon-box rounded-lg border border-[#ff4fd8]/40 bg-white/10 p-5 backdrop-blur-2xl"
        >
          <span className="shrink-0 text-[34px] drop-shadow-[0_10px_12px_rgba(31,182,255,0.55)]">{icon}</span>
          <div>
            <h2 className="mb-1 text-[15px] font-black">{title}</h2>
            <p className="text-[13px] leading-[1.4] text-white/70">{text}</p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

/* ---------- Stats strip ---------- */
const stats = [
  ["24/7", "live rooms"],
  ["10M+", "possible friends"],
  ["4.9", "party energy"],
  ["100+", "gift effects"],
];

export function Stats() {
  return (
    <section
      className="overflow-hidden border-y border-white/10 bg-[linear-gradient(90deg,#0a0322,#2b0a6e,#1fb6ff,#5b21e6,#d946ef)] py-5.5"
      aria-label="Mizvo Live highlights"
    >
      <div className="mx-auto grid max-w-295 grid-cols-2 gap-3 px-3 min-[420px]:gap-4 min-[420px]:px-4.5 md:grid-cols-4">
        {stats.map(([value, label], i) => (
          <Reveal
            key={label}
            delay={i * 0.1}
            scale={0.9}
            y={20}
            className="flex min-h-28 min-w-0 flex-col items-center justify-center gap-1 neon-box rounded-lg border border-[#3ee8ff]/40 bg-[#0a0322]/55 px-2 py-4 text-center shadow-[0_18px_45px_rgba(0,0,0,0.18)] backdrop-blur-xl min-[420px]:px-4 md:min-h-0 md:flex-row md:items-baseline md:justify-start md:gap-2.5 md:px-6 md:py-5 md:text-left"
          >
            <strong className="neon-text whitespace-nowrap text-[28px] leading-none min-[420px]:text-[32px] md:text-[34px]">{value}</strong>
            <span className="max-w-full wrap-break-word text-[11px] font-extrabold uppercase leading-4 text-white/75 min-[420px]:text-xs md:text-sm">{label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Agency reward ---------- */
const UsersIcon = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" aria-hidden="true" height="1em" width="1em">
    <path fill="none" d="M0 0h24v24H0z" />
    <path d="M12 12.75c1.63 0 3.07.39 4.24.9 1.08.48 1.76 1.56 1.76 2.73V18H6v-1.61c0-1.18.68-2.26 1.76-2.73 1.17-.52 2.61-.91 4.24-.91M4 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2m1.13 1.1c-.37-.06-.74-.1-1.13-.1-.99 0-1.93.21-2.78.58A2.01 2.01 0 0 0 0 16.43V18h4.5v-1.61c0-.83.23-1.61.63-2.29M20 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2m4 3.43c0-.81-.48-1.53-1.22-1.85A6.95 6.95 0 0 0 20 14c-.39 0-.76.04-1.13.1.4.68.63 1.46.63 2.29V18H24zM12 6c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3" />
  </svg>
);
const ClockIcon = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" aria-hidden="true" height="1em" width="1em">
    <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z" />
  </svg>
);

function Requirement({ icon, top, value, bottom, delay }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="relative flex min-h-68 w-full min-w-0 flex-col items-center justify-center rounded-[18px] border border-[#a78bfa]/70 bg-[linear-gradient(180deg,#1a0850,#08021c)] px-4 pb-7 pt-16 text-center sm:min-h-76 sm:px-5 sm:pt-18"
    >
      <span className="absolute left-1/2 top-0 grid h-18 w-18 -translate-x-1/2 -translate-y-1/3 place-items-center rounded-full border-2 border-[#c026d3] bg-[radial-gradient(circle,#3a1290,#12053d_72%)] text-[40px] text-[#ff4fd8] shadow-[0_0_15px_rgba(217,70,239,0.35)]">
        {icon}
      </span>
      <p className="text-sm font-black uppercase sm:text-lg">{top}</p>
      <strong className="mt-2 block max-w-full text-[clamp(36px,4vw,58px)] font-black uppercase leading-none text-[#ff4fd8] [text-shadow:0_3px_0_#6b0f7a]">{value}</strong>
      <p className="mt-2 text-xs font-black uppercase text-white/85 sm:text-base">{bottom}</p>
    </Reveal>
  );
}

function Reward({ src, alt, w, h, value, color, label, delay }) {
  return (
    <Reveal as="article" delay={delay} scale={0.85} className="text-center">
      <div className="flex h-40 items-end justify-center sm:h-52 lg:h-58">
        <motion.div
          className="h-full w-full"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.5, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image alt={alt} width={w} height={h} className="h-full w-full object-contain drop-shadow-[0_14px_14px_rgba(0,0,0,0.5)]" src={src} />
        </motion.div>
      </div>
      <strong className={`block text-[clamp(52px,6vw,82px)] font-black leading-[0.9] [text-shadow:0_4px_0_rgba(0,0,0,0.45)] ${color}`}>{value}</strong>
      <p className="mt-2 text-xl font-black uppercase tracking-[0.12em] sm:text-2xl">{label}</p>
    </Reveal>
  );
}

export function AgencyReward() {
  return (
    <section
      id="agency-rewards"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_18%_20%,rgba(124,58,237,0.22),transparent_26%),radial-gradient(circle_at_84%_72%,rgba(217,70,239,0.12),transparent_24%),linear-gradient(180deg,#2b0a6e_0%,#180748_52%,#2b0a6e_100%)] px-4 py-16 text-white sm:px-8 sm:py-20"
      aria-labelledby="agency-rewards-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[72px_72px] opacity-35" />
      <Reveal className="relative mx-auto w-full max-w-295 overflow-hidden neon-pulse rounded-[30px] border-2 border-[#ff4fd8]/70 bg-[linear-gradient(180deg,rgba(8,2,24,0.96)_0%,rgba(22,6,58,0.96)_45%,rgba(6,1,22,0.96)_100%)] px-3 pb-6 pt-5 shadow-[0_25px_75px_rgba(10,3,34,0.5),inset_0_0_60px_rgba(31,182,255,0.1)] backdrop-blur-xl sm:px-8 sm:pb-9 lg:px-10">
        <div className="pointer-events-none absolute inset-2 rounded-[21px] border border-[#c026d3]/45" />
        <motion.div className="pointer-events-none absolute left-7 top-8 text-2xl text-[#ff4fd8] sm:text-4xl" animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }}>✦</motion.div>
        <motion.div className="pointer-events-none absolute right-8 top-12 text-2xl text-[#3ee8ff] sm:text-4xl" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>◆</motion.div>
        <Float className="pointer-events-none absolute right-[12%] top-32 rotate-12 text-3xl sm:text-5xl">🎁</Float>

        <header className="relative z-10 text-center">
          <motion.div
            className="relative mx-auto w-fit"
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 120, damping: 12 }}
          >
            <Image
              alt="Mizvo Live dolphin mascot holding a reward coin"
              width={1248}
              height={832}
              className="mx-auto h-40 w-64 object-contain drop-shadow-[0_14px_22px_rgba(168,85,247,0.45)] sm:h-56 sm:w-90 lg:h-64 lg:w-104"
              src="/assets/secondary-logo.png"
            />
          </motion.div>
          <div className="relative mx-auto -mt-4 max-w-240 px-3 sm:-mt-8 sm:px-10">
            <span className="absolute left-0 top-1/2 h-12 w-full -translate-y-1/2 skew-x-[-8deg] border-2 border-[#c026d3] bg-[#140540] shadow-[0_0_18px_rgba(217,70,239,0.3)] sm:h-16" />
            <span className="absolute -left-3 top-1/2 h-9 w-16 -translate-y-1/2 border-y-2 border-l-2 border-[#c026d3] bg-[#22086b] sm:-left-8 sm:w-24" />
            <span className="absolute -right-3 top-1/2 h-9 w-16 -translate-y-1/2 border-y-2 border-r-2 border-[#c026d3] bg-[#22086b] sm:-right-8 sm:w-24" />
            <h2
              id="agency-rewards-title"
              className="relative z-10 py-3 text-[clamp(23px,4vw,52px)] font-black uppercase tracking-tight text-white neon-text neon-flicker sm:py-4"
            >
              ★ New Agency Reward ★
            </h2>
          </div>
        </header>

        <div className="relative z-10 mt-9 grid gap-7 lg:grid-cols-2 lg:items-stretch xl:gap-9">
          <div className="flex flex-col rounded-[24px] border-2 border-[#3ee8ff]/70 bg-[#0c0326]/90 p-3 shadow-[inset_0_0_30px_rgba(124,58,237,0.14)] sm:p-6 lg:min-h-110 lg:p-7">
            <p className="mb-7 text-center text-sm font-black uppercase tracking-[0.2em] text-[#3ee8ff]">Agency requirements</p>
            <div className="grid flex-1 items-stretch gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              <Requirement icon={<UsersIcon />} top="Invite" value="25" bottom="Host" delay={0.1} />
              <span className="grid place-items-center text-4xl font-black text-[#ff4fd8] [text-shadow:0_0_12px_rgba(217,70,239,0.7)]">+</span>
              <Requirement icon={<ClockIcon />} top="And work minimum" value="10M" bottom="Within first 15 days" delay={0.25} />
            </div>
          </div>

          <div className="relative flex flex-col lg:min-h-110">
            <div className="relative z-20 mx-auto -mb-4 w-[86%] skew-x-[-6deg] border-2 border-[#ff7ae6] bg-[linear-gradient(180deg,#ff7ae6,#a21caf)] px-3 py-2 text-center shadow-[0_5px_15px_rgba(0,0,0,0.45)] sm:py-3">
              <p className="skew-x-[6deg] whitespace-nowrap text-[clamp(15px,2vw,27px)] font-black uppercase text-[#0a0322]">Will get extra reward</p>
            </div>
            <div className="relative z-10 flex flex-1 items-center rounded-[24px] border-2 border-[#c026d3]/75 bg-[#0a0320]/95 px-3 pb-5 pt-10 sm:px-6 sm:pb-7 sm:pt-12 lg:px-7">
              <div className="grid w-full items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
                <Reward src="/assets/1783682477416.png" alt="Coins reward" w={843} h={531} value="500K" color="text-[#ff4fd8]" label="Coins" delay={0.2} />
                <span className="grid place-items-center text-5xl font-black text-[#3ee8ff] [text-shadow:0_0_14px_#5b21e6]">+</span>
                <Reward src="/assets/1783683598242.png" alt="USD reward" w={688} h={642} value="$5" color="text-[#4ade80]" label="USD" delay={0.35} />
              </div>
            </div>
          </div>
        </div>

        <Reveal
          as="aside"
          className="relative z-10 mt-7 rounded-[20px] border-2 border-[#ca62ff]/75 bg-[linear-gradient(90deg,#301073,#090d31,#301073)] px-5 pb-5 pt-10 text-center shadow-[0_0_24px_rgba(202,98,255,0.2)] sm:px-8 sm:pb-7 sm:pt-12"
        >
          <div className="absolute -top-4 left-5 flex items-center gap-3 rounded-r-full border-2 border-[#ca62ff] bg-[#421399] py-1 pl-2 pr-7 text-lg font-black uppercase sm:text-2xl">
            <motion.span
              className="grid h-11 w-11 place-items-center rounded-full border border-[#ff4fd8] bg-[#25105d]"
              animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2.5 }}
            >
              🔔
            </motion.span>{" "}
            Note
          </div>
          <p className="text-[clamp(18px,3.3vw,30px)] font-black uppercase leading-snug">
            <span className="text-[#ff4fd8]">This reward is only in</span>
            <br />
            first month after joining Mizvo Live
          </p>
        </Reveal>
        <p className="relative z-10 mt-7 whitespace-pre text-center text-xs font-black uppercase tracking-[0.2em] text-[#e879f9] max-sm:whitespace-normal sm:text-base">
          ★ ★ ★   Mizvo Live — Grow together, earn together!   ★ ★ ★
        </p>
      </Reveal>
    </section>
  );
}

/* ---------- Feature rows ---------- */
const features = [
  ["Live rooms", "Voice Chat Party", "/assets/voice-party.png", ["😍", "💖"], "Jump into glowing voice rooms, meet new friends, and make every conversation feel like a celebration."],
  ["Gift magic", "Send Gifts", "/assets/send-gifts.png", ["🎁", "⚡"], "Send love with show-stopping gifts, animated reactions, and bright moments that make friends smile."],
  ["Discovery", "Discover Chat Rooms", "/assets/chat-rooms.png", ["😍", "💖"], "Millions of rooms are waiting for you, from casual hangouts to high-energy party stages."],
  ["VIP moments", "Noble Privilege", "/assets/noble-privilege.png", ["🎁", "⚡"], "Unlock rides, medals, frames, room cards, and VIP effects built for unforgettable entrances."],
];

export function Features() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_15%_8%,rgba(31,182,255,0.30),transparent_25%),radial-gradient(circle_at_84%_34%,rgba(91,33,230,0.35),transparent_25%),linear-gradient(180deg,#0a0322_0%,#180748_45%,#2b0a6e_100%)] px-[clamp(22px,5vw,84px)] py-20 max-[560px]:px-4.5 max-[560px]:py-14">
      {features.map(([eyebrow, title, img, pops, copy], i) => {
        const flip = i % 2 === 1;
        return (
          <article
            key={title}
            className="mx-auto grid min-h-190 max-w-280 grid-cols-[minmax(300px,0.95fr)_minmax(300px,1fr)] items-center gap-[clamp(36px,7vw,120px)] max-[900px]:min-h-0 max-[900px]:grid-cols-1 max-[900px]:gap-4.5 max-[900px]:py-13.5"
          >
            <div className={`relative grid min-h-140 place-items-center max-[900px]:min-h-0 ${flip ? "order-2 max-[900px]:order-0" : ""}`}>
              <div className="absolute h-[72%] w-[72%] rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.24),transparent_68%)] blur-2xl" />
              <Float className="absolute left-4.5 top-18 z-20 grid h-18 w-18 place-items-center neon-box rounded-[22px] border border-[#3ee8ff]/50 bg-white/10 text-[38px] shadow-[0_20px_45px_rgba(34,30,82,0.25)] backdrop-blur-xl max-[560px]:h-14 max-[560px]:w-14 max-[560px]:text-3xl">
                {pops[0]}
              </Float>
              <Float delay={0.6} duration={5} className="absolute bottom-21.5 right-5 z-20 grid h-18 w-18 place-items-center neon-box rounded-[22px] border border-[#3ee8ff]/50 bg-white/10 text-[38px] shadow-[0_20px_45px_rgba(34,30,82,0.25)] backdrop-blur-xl max-[560px]:h-14 max-[560px]:w-14 max-[560px]:text-3xl">
                {pops[1]}
              </Float>
              <Reveal x={flip ? 80 : -80} y={0} className="relative z-10 w-[min(100%,470px)]">
                <motion.div whileHover={{ scale: 1.04, rotate: flip ? 2 : -2 }} transition={{ type: "spring", stiffness: 200 }}>
                  <Image alt={title} width={620} height={760} className="w-full drop-shadow-[0_36px_42px_rgba(12,8,52,0.38)]" src={img} />
                </motion.div>
              </Reveal>
            </div>
            <Reveal
              x={flip ? -60 : 60}
              y={0}
              delay={0.15}
              className={`relative max-w-132.5 neon-box rounded-lg border border-[#ff4fd8]/35 bg-white/8 p-8 backdrop-blur-2xl ${flip ? "order-1 max-[900px]:order-0" : ""}`}
            >
              <p className="neon-text-cyan mb-3.5 text-[13px] font-black uppercase text-[#3ee8ff]">{eyebrow}</p>
              <h2 className="neon-text relative z-10 text-[clamp(40px,5vw,68px)] font-black leading-none max-[560px]:text-[42px]">{title}</h2>
              <motion.span
                className="mb-6 -mt-3.5 block h-4.25 w-47.5 origin-left rounded-full bg-[linear-gradient(90deg,#22e5ff,#d946ef,rgba(217,70,239,0))]"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.5 }}
              />
              <p className="text-lg leading-[1.75] text-white/80">{copy}</p>
            </Reveal>
          </article>
        );
      })}
    </section>
  );
}

/* ---------- About ---------- */
export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_18%_20%,rgba(124,58,237,0.32),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(217,70,239,0.24),transparent_26%),linear-gradient(180deg,#2b0a6e_0%,#5b21e6_45%,#1fb6ff_100%)] px-[clamp(22px,5vw,84px)] pb-24 pt-45 text-center max-[560px]:pt-32.5"
    >
      <motion.span
        className="absolute left-[12%] top-30 h-42.5 w-42.5 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.65),transparent_64%)]"
        animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.span
        className="absolute bottom-27.5 right-[10%] h-55 w-55 rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.58),transparent_64%)]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, delay: 1, repeat: Infinity }}
      />
      <div className="absolute left-1/2 -top-32.5 h-77.5 w-[140vw] -translate-x-1/2 -rotate-2 rounded-b-[50%] bg-[#2b0a6e]" />
      <Reveal as="h2" className="neon-gradient-text relative z-10 mb-9 text-[clamp(40px,6vw,68px)] font-black">
        About Us
      </Reveal>
      <Reveal
        as="p"
        delay={0.15}
        className="relative z-10 mx-auto mb-14.5 max-w-240 neon-box rounded-lg border border-[#ff4fd8]/35 bg-[#0a0322]/40 p-7 text-[17px] leading-loose text-white/85 shadow-[0_24px_70px_rgba(0,0,0,0.16)] backdrop-blur-xl"
      >
        Mizvo Live is a group voice chat app built for real human community, fun entertainment, and friendly online moments. Meet people through voice, build relationships, and discover social talent from around the world.
      </Reveal>
      <Reveal delay={0.25} scale={0.92} className="relative z-10 m-auto w-[min(100%,900px)]">
        <Image
          alt="Hong Kong office and map"
          width={900}
          height={433}
          className="w-full rounded-[34px] border border-[#3ee8ff]/50 shadow-[0_0_40px_rgba(255,79,216,0.35),0_0_80px_rgba(62,232,255,0.2)]"
          src="/assets/hong-kong-map.png"
        />
      </Reveal>
    </section>
  );
}
