"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Float, ease } from "../Motion";

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.megachat.megalive";

const navLinks = [
  ["#home", "Home"],
  ["#overview", "Overview"],
  ["#about", "About us"],
  ["/privacy-policy", "Privacy & Policies"],
  ["/terms", "Terms"],
];

const mobileLinks = [
  ["#home", "Home"],
  ["#overview", "Overview"],
  ["#about", "About us"],
  ["/privacy-policy", "Privacy & Policies"],
  ["/terms", "Terms & Conditions"],
  ["/delete-account", "Delete account"],
];

const stores = ["Apple Store", "Google Play", "Huawei", "Android"];

const orbits = [
  ["💬", "left-6 top-[52px]"],
  ["💝", "right-6 top-[118px]"],
  ["🎤", "bottom-[120px] left-1"],
  ["✨", "bottom-[58px] right-14"],
];

function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-60">
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-[#07021a]/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            id="mobile-navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease }}
            className="absolute right-0 top-0 flex h-full w-[min(86vw,360px)] flex-col border-l border-[#3ee8ff]/35 bg-[radial-gradient(circle_at_100%_0%,rgba(124,58,237,0.18),transparent_34%),linear-gradient(180deg,#0a0322,#180748)] p-6 text-white shadow-[-25px_0_70px_rgba(7,2,26,0.55)]"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-5">
              <span className="text-sm font-black uppercase tracking-wider text-[#3ee8ff]">Navigation</span>
              <button
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/10 text-2xl transition hover:rotate-90 hover:bg-white/20"
                aria-label="Close navigation menu"
              >
                ×
              </button>
            </div>
            <nav className="mt-8 grid gap-3" aria-label="Mobile navigation">
              {mobileLinks.map(([href, label], i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}
                >
                  <Link
                    onClick={onClose}
                    className="block rounded-2xl border border-white/15 bg-white/8 px-5 py-4 text-lg font-black transition duration-300 hover:translate-x-1 hover:border-[#3ee8ff]/60 hover:bg-white/15"
                    href={href}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <a
              className="mt-auto flex min-h-12 items-center justify-center rounded-full border border-[#f5a3ff] bg-[#d946ef] px-6 text-sm font-black uppercase tracking-wider text-[#0a0322] shadow-[0_12px_30px_rgba(7,2,26,0.35)] transition hover:-translate-y-0.5 hover:bg-[#e879f9]"
              href={PLAY_URL}
            >
              Download
            </a>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function Hero() {
  const [open, setOpen] = useState(false);
  const titleLines = ["Make friends", "through your", "voice"];
  const lineClass = (i) => (i === 2 ? "block neon-gradient-text" : "block neon-text");

  return (
    <section
      id="home"
      className="relative min-h-220 overflow-hidden bg-[radial-gradient(circle_at_21%_30%,rgba(255,255,255,0.24),transparent_10%),radial-gradient(circle_at_71%_20%,rgba(168,85,247,0.38),transparent_22%),linear-gradient(130deg,#0a0322_0%,#2b0a6e_42%,#5b21e6_70%,#1fb6ff_100%)] bg-size-[180%_180%] px-[clamp(22px,5vw,82px)] pb-30 pt-7 after:absolute after:bottom-[-18vw] after:right-[-18vw] after:h-[52vw] after:w-[52vw] after:rounded-full after:bg-white/15 after:blur-xl max-[900px]:min-h-0 max-[900px]:pb-24 max-[560px]:px-4.5 max-[560px]:pb-20 max-[560px]:pt-5"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_21%_30%,rgba(255,255,255,0.24),transparent_10%),radial-gradient(circle_at_71%_20%,rgba(168,85,247,0.38),transparent_22%),linear-gradient(130deg,#0a0322_0%,#2b0a6e_42%,#5b21e6_70%,#1fb6ff_100%)] bg-size-[180%_180%]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-size-[96px_96px] opacity-25 mask-[linear-gradient(to_bottom,#000_0%,transparent_82%)]" />

      <motion.nav
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="site-header relative z-10 mx-auto flex max-w-295 items-center justify-between gap-6 max-[900px]:items-start"
        aria-label="Main navigation"
      >
        <a className="flex items-center gap-3 font-black" href="#home">
          <Image alt="Mizvo Live logo" width={512} height={512} priority className="neon-pulse h-12 w-12 shrink-0 rounded-full object-contain" src="/assets/mizvo-icon.png" />
          <span className="neon-brand text-2xl font-black tracking-tight max-[560px]:text-xl">Mizvo Live</span>
        </a>
        <div className="flex items-center gap-[clamp(18px,4vw,56px)] text-xs font-black uppercase max-[900px]:hidden">
          {navLinks.map(([href, label]) => (
            <Link key={href} className="nav-link" href={href}>
              {label}
            </Link>
          ))}
        </div>
        <a
          className="inline-flex min-h-10.5 min-w-32 items-center justify-center neon-pulse rounded-full border border-[#ff4fd8]/80 bg-[#0a0322]/45 px-6 text-xs font-black uppercase shadow-[0_12px_35px_rgba(10,3,34,0.3)] backdrop-blur-xl transition hover:bg-[#d946ef] max-[900px]:hidden"
          href={PLAY_URL}
        >
          Download
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-white/35 bg-[#0a0322]/45 shadow-[0_12px_30px_rgba(10,3,34,0.3)] backdrop-blur-xl transition hover:border-[#3ee8ff] hover:bg-white/15 max-[900px]:grid"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <span className="grid gap-1.5" aria-hidden="true">
            <span className="block h-0.5 w-5 rounded-full bg-white" />
            <span className="block h-0.5 w-5 rounded-full bg-white" />
            <span className="block h-0.5 w-5 rounded-full bg-white" />
          </span>
        </button>
      </motion.nav>

      <div className="relative z-10 mx-auto mt-28 grid max-w-295 grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)] items-center gap-[clamp(36px,6vw,96px)] max-[900px]:mt-17.5 max-[900px]:grid-cols-1">
        <div className="max-w-170">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="neon-text-cyan mb-5 text-[13px] font-extrabold uppercase text-[#3ee8ff]"
          >
            Voice rooms, gifts, friends, and pure live energy
          </motion.p>
          <h1 className="m-0 text-[clamp(52px,8vw,104px)] font-black leading-[0.94] max-[560px]:text-[52px]">
            {titleLines.map((line, i) => (
              <span key={line} className="-mx-6 -my-3 block overflow-hidden px-6 py-3">
                <motion.span
                  className={lineClass(i)}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mb-11 mt-7 max-w-147.5 text-[clamp(16px,2vw,20px)] leading-[1.7] text-white/85"
          >
            Mizvo Live brings real-time voice rooms, playful gifts, and warm communities into one electric social stage.
          </motion.p>
          <div id="download" className="flex flex-wrap gap-4">
            {stores.map((s, i) => (
              <motion.a
                key={s}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + i * 0.08 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="inline-flex min-h-10.5 min-w-36.25 items-center justify-center neon-box rounded-xl border border-[#3ee8ff]/60 bg-[#0a0322]/40 px-5 font-black shadow-[0_12px_35px_rgba(10,3,34,0.3)] backdrop-blur-xl transition-colors hover:border-[#e879f9] hover:bg-[#5b21e6]/70 max-[560px]:min-w-[calc(50%-8px)]"
                href={s === "Google Play" ? PLAY_URL : "#"}
              >
                {s}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="relative grid min-h-140 place-items-center max-[900px]:min-h-115 max-[560px]:min-h-97.5" aria-hidden="true">
          <motion.div
            className="absolute h-102.5 w-102.5 rounded-full border-2 border-[#ff4fd8]/60 shadow-[0_0_30px_rgba(255,79,216,0.5),0_0_60px_rgba(62,232,255,0.25),inset_0_0_80px_rgba(168,85,247,0.25)]"
            animate={{ scale: [1, 1.06, 1], rotate: 360 }}
            transition={{ scale: { duration: 6, repeat: Infinity }, rotate: { duration: 40, repeat: Infinity, ease: "linear" } }}
          />
          <div className="absolute h-71.25 w-71.25 rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.26),transparent_65%)] blur-[2px]" />
          <motion.div
            className="relative z-10 w-[min(100%,430px)]"
            initial={{ opacity: 0, y: 80, rotate: 6 }}
            animate={{ opacity: 1, y: [0, -14, 0], rotate: 0 }}
            transition={{
              opacity: { duration: 0.9, delay: 0.4 },
              rotate: { duration: 0.9, delay: 0.4, ease },
              y: { duration: 6, delay: 1.3, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <Image alt="" width={540} height={650} priority className="w-full drop-shadow-[0_44px_46px_rgba(24,12,104,0.34)]" src="/assets/chat-rooms.png" />
          </motion.div>
          {orbits.map(([emoji, pos], i) => (
            <Float
              key={emoji}
              delay={0.8 + i * 0.15}
              duration={3.5 + i * 0.6}
              className={`absolute z-20 grid h-16 w-16 place-items-center neon-box rounded-[20px] border border-[#ff4fd8]/60 bg-white/10 text-3xl shadow-[0_18px_42px_rgba(20,10,90,0.18)] backdrop-blur-xl max-[560px]:h-13 max-[560px]:w-13 max-[560px]:text-2xl ${pos}`}
            >
              {emoji}
            </Float>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="pointer-events-none absolute bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-[clamp(72px,16vw,230px)] font-black leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgba(255,79,216,0.4)] [text-shadow:0_0_30px_rgba(217,70,239,0.35)]"
      >
        Mizvo Live
      </motion.div>
      <div className="neon-line pointer-events-none absolute bottom-0 left-0 right-0" />

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
