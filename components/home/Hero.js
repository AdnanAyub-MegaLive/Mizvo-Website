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
            className="absolute inset-0 bg-[#020b22]/75 backdrop-blur-sm"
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
            className="absolute right-0 top-0 flex h-full w-[min(86vw,360px)] flex-col border-l border-[#6fdbff]/35 bg-[radial-gradient(circle_at_100%_0%,rgba(5,213,255,0.18),transparent_34%),linear-gradient(180deg,#03153f,#052c6f)] p-6 text-white shadow-[-25px_0_70px_rgba(2,11,34,0.55)]"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-5">
              <span className="text-sm font-black uppercase tracking-wider text-[#8be9ff]">Navigation</span>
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
                    className="block rounded-2xl border border-white/15 bg-white/8 px-5 py-4 text-lg font-black transition duration-300 hover:translate-x-1 hover:border-[#6fdbff]/60 hover:bg-white/15"
                    href={href}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <a
              className="mt-auto flex min-h-12 items-center justify-center rounded-full border border-[#f8d47c] bg-[#d79722] px-6 text-sm font-black uppercase tracking-wider text-[#03153f] shadow-[0_12px_30px_rgba(2,11,34,0.35)] transition hover:-translate-y-0.5 hover:bg-[#f0b94b]"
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

  return (
    <section
      id="home"
      className="relative min-h-220 overflow-hidden bg-[radial-gradient(circle_at_21%_30%,rgba(255,255,255,0.24),transparent_10%),radial-gradient(circle_at_71%_20%,rgba(2,207,255,0.38),transparent_22%),linear-gradient(130deg,#03153f_0%,#064ba8_42%,#087fd1_70%,#05bde9_100%)] bg-size-[180%_180%] px-[clamp(22px,5vw,82px)] pb-30 pt-7 after:absolute after:bottom-[-18vw] after:right-[-18vw] after:h-[52vw] after:w-[52vw] after:rounded-full after:bg-white/15 after:blur-xl max-[900px]:min-h-0 max-[900px]:pb-24 max-[560px]:px-4.5 max-[560px]:pb-20 max-[560px]:pt-5"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_21%_30%,rgba(255,255,255,0.24),transparent_10%),radial-gradient(circle_at_71%_20%,rgba(2,207,255,0.38),transparent_22%),linear-gradient(130deg,#03153f_0%,#064ba8_42%,#087fd1_70%,#05bde9_100%)] bg-size-[180%_180%]"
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
          <span className="grid h-12 w-14 shrink-0 place-items-center backdrop-blur-xl">
            <Image alt="Mega Chat Live logo" width={250} height={250} priority className="h-full w-full object-contain" src="/assets/megalive-logo.png" />
          </span>
        </a>
        <div className="flex items-center gap-[clamp(18px,4vw,56px)] text-xs font-black uppercase max-[900px]:hidden">
          {navLinks.map(([href, label]) => (
            <Link key={href} className="nav-link" href={href}>
              {label}
            </Link>
          ))}
        </div>
        <a
          className="inline-flex min-h-10.5 min-w-32 items-center justify-center rounded-full border border-[#f0b94b]/70 bg-[#03153f]/45 px-6 text-xs font-black uppercase shadow-[0_12px_35px_rgba(3,21,63,0.3)] backdrop-blur-xl transition hover:bg-[#d79722] max-[900px]:hidden"
          href={PLAY_URL}
        >
          Download
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-white/35 bg-[#03153f]/45 shadow-[0_12px_30px_rgba(3,21,63,0.3)] backdrop-blur-xl transition hover:border-[#6fdbff] hover:bg-white/15 max-[900px]:grid"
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
            className="mb-5 text-[13px] font-extrabold uppercase text-white/85"
          >
            Voice rooms, gifts, friends, and pure live energy
          </motion.p>
          <h1 className="m-0 text-[clamp(52px,8vw,104px)] font-black leading-[0.94] max-[560px]:text-[52px]">
            {titleLines.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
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
            Mega Chat Live brings real-time voice rooms, playful gifts, and warm communities into one electric social stage.
          </motion.p>
          <div id="download" className="flex flex-wrap gap-4">
            {stores.map((s, i) => (
              <motion.a
                key={s}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + i * 0.08 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="inline-flex min-h-10.5 min-w-36.25 items-center justify-center rounded-xl border border-[#85eaff]/60 bg-[#03153f]/40 px-5 font-black shadow-[0_12px_35px_rgba(3,21,63,0.3)] backdrop-blur-xl transition-colors hover:border-[#f0b94b] hover:bg-[#087fd1]/70 max-[560px]:min-w-[calc(50%-8px)]"
                href={s === "Google Play" ? PLAY_URL : "#"}
              >
                {s}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="relative grid min-h-140 place-items-center max-[900px]:min-h-115 max-[560px]:min-h-97.5" aria-hidden="true">
          <motion.div
            className="absolute h-102.5 w-102.5 rounded-full border-2 border-white/25 shadow-[inset_0_0_80px_rgba(255,255,255,0.12)] blur-[2px]"
            animate={{ scale: [1, 1.06, 1], rotate: 360 }}
            transition={{ scale: { duration: 6, repeat: Infinity }, rotate: { duration: 40, repeat: Infinity, ease: "linear" } }}
          />
          <div className="absolute h-71.25 w-71.25 rounded-full bg-[radial-gradient(circle,rgba(22,243,255,0.26),transparent_65%)] blur-[2px]" />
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
              className={`absolute z-20 grid h-16 w-16 place-items-center rounded-[20px] border border-white/45 bg-white/15 text-3xl shadow-[0_18px_42px_rgba(20,10,90,0.18)] backdrop-blur-xl max-[560px]:h-13 max-[560px]:w-13 max-[560px]:text-2xl ${pos}`}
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
        className="pointer-events-none absolute bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-[clamp(72px,16vw,230px)] font-black leading-[0.8] text-white/10"
      >
        Mega Live
      </motion.div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
