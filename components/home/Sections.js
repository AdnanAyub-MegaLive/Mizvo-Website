"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, Float } from "../Motion";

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
      <span className="absolute left-1/2 top-0 grid h-18 w-18 -translate-x-1/2 -translate-y-1/3 place-items-center rounded-full border-2 border-[#b31fcf] bg-[radial-gradient(circle,#3a1290,#12053d_72%)] text-[40px] text-[#ff2bf1] shadow-[0_0_15px_rgba(217,70,239,0.35)]">
        {icon}
      </span>
      <p className="text-sm font-black uppercase sm:text-lg">{top}</p>
      <strong className="mt-2 block max-w-full text-[clamp(36px,4vw,58px)] font-black uppercase leading-none text-[#ff2bf1] [text-shadow:0_3px_0_#6b0f7a]">{value}</strong>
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
      className="relative overflow-hidden bg-[radial-gradient(circle_at_18%_20%,rgba(124,58,237,0.22),transparent_26%),radial-gradient(circle_at_84%_72%,rgba(217,70,239,0.12),transparent_24%),linear-gradient(180deg,#2a0b7a_0%,#14105a_52%,#2a0b7a_100%)] px-4 py-16 text-white sm:px-8 sm:py-20"
      aria-labelledby="agency-rewards-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[72px_72px] opacity-35" />
      <Reveal className="relative mx-auto w-full max-w-295 overflow-hidden neon-pulse rounded-[30px] border-2 border-[#ff2bf1]/70 bg-[linear-gradient(180deg,rgba(8,2,24,0.96)_0%,rgba(22,6,58,0.96)_45%,rgba(6,1,22,0.96)_100%)] px-3 pb-6 pt-5 shadow-[0_25px_75px_rgba(7,8,38,0.5),inset_0_0_60px_rgba(31,182,255,0.1)] backdrop-blur-xl sm:px-8 sm:pb-9 lg:px-10">
        <div className="pointer-events-none absolute inset-2 rounded-[21px] border border-[#b31fcf]/45" />
        <motion.div className="pointer-events-none absolute left-7 top-8 text-2xl text-[#ff2bf1] sm:text-4xl" animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }}>✦</motion.div>
        <motion.div className="pointer-events-none absolute right-8 top-12 text-2xl text-[#12c8ff] sm:text-4xl" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>◆</motion.div>
        <Float className="pointer-events-none absolute right-[12%] top-32 rotate-12 text-3xl sm:text-5xl">🎁</Float>

        <header className="relative z-10 text-center">
          <motion.div
            className="relative mx-auto w-fit"
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 120, damping: 12 }}
          >
            <motion.div
              className="neon-ring absolute -inset-3 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            />
            <Image
              alt="Mizvo Live logo"
              width={512}
              height={512}
              className="neon-pulse relative mx-auto h-32 w-32 rounded-full object-contain sm:h-40 sm:w-40 lg:h-44 lg:w-44"
              src="/assets/mizvo-icon.png"
            />
          </motion.div>
          <div className="relative mx-auto mt-8 max-w-240 px-3 sm:mt-10 sm:px-10">
            <span className="absolute left-0 top-1/2 h-12 w-full -translate-y-1/2 skew-x-[-8deg] border-2 border-[#b31fcf] bg-[#140540] shadow-[0_0_18px_rgba(217,70,239,0.3)] sm:h-16" />
            <span className="absolute -left-3 top-1/2 h-9 w-16 -translate-y-1/2 border-y-2 border-l-2 border-[#b31fcf] bg-[#22086b] sm:-left-8 sm:w-24" />
            <span className="absolute -right-3 top-1/2 h-9 w-16 -translate-y-1/2 border-y-2 border-r-2 border-[#b31fcf] bg-[#22086b] sm:-right-8 sm:w-24" />
            <h2
              id="agency-rewards-title"
              className="relative z-10 py-3 text-[clamp(23px,4vw,52px)] font-black uppercase tracking-tight text-white neon-text neon-flicker sm:py-4"
            >
              ★ New Agency Reward ★
            </h2>
          </div>
        </header>

        <div className="relative z-10 mt-9 grid gap-7 lg:grid-cols-2 lg:items-stretch xl:gap-9">
          <div className="flex flex-col rounded-[24px] border-2 border-[#12c8ff]/70 bg-[#0c0326]/90 p-3 shadow-[inset_0_0_30px_rgba(124,58,237,0.14)] sm:p-6 lg:min-h-110 lg:p-7">
            <p className="mb-7 text-center text-sm font-black uppercase tracking-[0.2em] text-[#12c8ff]">Agency requirements</p>
            <div className="grid flex-1 items-stretch gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              <Requirement icon={<UsersIcon />} top="Invite" value="25" bottom="Host" delay={0.1} />
              <span className="grid place-items-center text-4xl font-black text-[#ff2bf1] [text-shadow:0_0_12px_rgba(217,70,239,0.7)]">+</span>
              <Requirement icon={<ClockIcon />} top="And work minimum" value="10M" bottom="Within first 15 days" delay={0.25} />
            </div>
          </div>

          <div className="relative flex flex-col lg:min-h-110">
            <div className="relative z-20 mx-auto -mb-4 w-[86%] skew-x-[-6deg] border-2 border-[#ff7ae6] bg-[linear-gradient(180deg,#ff7ae6,#a21caf)] px-3 py-2 text-center shadow-[0_5px_15px_rgba(0,0,0,0.45)] sm:py-3">
              <p className="skew-x-[6deg] whitespace-nowrap text-[clamp(15px,2vw,27px)] font-black uppercase text-[#070826]">Will get extra reward</p>
            </div>
            <div className="relative z-10 flex flex-1 items-center rounded-[24px] border-2 border-[#b31fcf]/75 bg-[#070826]/95 px-3 pb-5 pt-10 sm:px-6 sm:pb-7 sm:pt-12 lg:px-7">
              <div className="grid w-full items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
                <Reward src="/assets/1783682477416.png" alt="Coins reward" w={843} h={531} value="500K" color="text-[#ff2bf1]" label="Coins" delay={0.2} />
                <span className="grid place-items-center text-5xl font-black text-[#12c8ff] [text-shadow:0_0_14px_#3339c8]">+</span>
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
              className="grid h-11 w-11 place-items-center rounded-full border border-[#ff2bf1] bg-[#25105d]"
              animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2.5 }}
            >
              🔔
            </motion.span>{" "}
            Note
          </div>
          <p className="text-[clamp(18px,3.3vw,30px)] font-black uppercase leading-snug">
            <span className="text-[#ff2bf1]">This reward is only in</span>
            <br />
            first month after joining Mizvo Live
          </p>
        </Reveal>
        <p className="relative z-10 mt-7 whitespace-pre text-center text-xs font-black uppercase tracking-[0.2em] text-[#e57bff] max-sm:whitespace-normal sm:text-base">
          ★ ★ ★   Mizvo Live — Grow together, earn together!   ★ ★ ★
        </p>
      </Reveal>
    </section>
  );
}
