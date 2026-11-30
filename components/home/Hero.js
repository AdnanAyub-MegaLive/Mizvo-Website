"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Float, ease } from "../Motion";

export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.megachat.megalive";

const navLinks = [
  ["#home", "Home"],
  ["#overview", "Overview"],
  ["#features", "Features"],
  ["#about", "About"],
  ["/privacy-policy", "Privacy"],
  ["/terms", "Terms"],
];

const mobileLinks = [
  ["#home", "Home"],
  ["#overview", "Overview"],
  ["#features", "Features"],
  ["#about", "About us"],
  ["/privacy-policy", "Privacy & Policies"],
  ["/terms", "Terms & Conditions"],
  ["/delete-account", "Delete account"],
];

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
    <path fill="#12c8ff" d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Z" />
    <path fill="#ff2bf1" d="m17.1 8.7-3.3 3.3-10.2-10.2c.3-.2.8-.2 1.2 0l12.3 6.9Z" />
    <path fill="#3339c8" d="m17.1 15.3-12.3 6.9c-.4.2-.9.2-1.2 0L13.8 12l3.3 3.3Z" />
    <path fill="#9810b4" d="m20.4 13.4-3.3 1.9-3.3-3.3 3.3-3.3 3.3 1.9c1 .6 1 2.2 0 2.8Z" />
  </svg>
);

// [label, small caption, href, icon]
const stores = [
  ["Google Play", "Get it on", PLAY_URL, <PlayIcon key="p" />],
  ["Huawei", "Explore it on", "#", <span key="h" className="text-2xl">📱</span>],
  ["Android", "Download APK", "#", <span key="a" className="text-2xl">🤖</span>],
];


function SoundWave({ bars = 28 }) {
  return (
    <div className="flex h-12 items-center justify-center gap-1" aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <motion.span
          key={i}
          className="w-1 rounded-full bg-[linear-gradient(180deg,#ff0bff,#3339c8,#0fb7ff)] shadow-[0_0_8px_rgba(255,11,255,0.6)]"
          animate={{ height: ["20%", `${30 + ((i * 37) % 70)}%`, "20%"] }}
          transition={{ duration: 0.9 + (i % 5) * 0.15, repeat: Infinity, ease: "easeInOut", delay: (i % 7) * 0.08 }}
        />
      ))}
    </div>
  );
}

/* ---------- Floating glass header ---------- */
function Header({ onMenu, open }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex max-w-300 items-center justify-between gap-6 rounded-full border px-3 py-2 transition-all duration-500 sm:px-4 ${
          scrolled
            ? "border-[#ff2bf1]/35 bg-[#070826]/75 shadow-[0_0_30px_rgba(255,43,241,0.25),0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : "border-white/10 bg-white/5 backdrop-blur-md"
        }`}
      >
        <a className="flex items-center gap-2.5" href="#home">
          <Image alt="Mizvo Live logo" width={512} height={512} priority className="neon-pulse h-10 w-10 shrink-0 rounded-full" src="/assets/mizvo-icon.png" />
          <span className="neon-brand text-xl font-black tracking-tight">Mizvo Live</span>
        </a>
        <div className="flex items-center gap-1 text-[13px] font-bold max-[960px]:hidden">
          {navLinks.map(([href, label]) => (
            <Link key={href} href={href} className="rounded-full px-4 py-2 text-white/75 transition hover:bg-white/10 hover:text-white hover:[text-shadow:0_0_12px_#ff2bf1]">
              {label}
            </Link>
          ))}
        </div>
        <a
          href={PLAY_URL}
          className="neon-btn rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white max-[960px]:hidden"
        >
          Download
        </a>
        <button
          type="button"
          onClick={onMenu}
          className="hidden h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/5 max-[960px]:grid"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <span className="grid gap-1.5" aria-hidden="true">
            <span className="block h-0.5 w-5 rounded-full bg-[#ff2bf1] shadow-[0_0_6px_#ff2bf1]" />
            <span className="block h-0.5 w-3.5 justify-self-end rounded-full bg-[#12c8ff] shadow-[0_0_6px_#12c8ff]" />
            <span className="block h-0.5 w-5 rounded-full bg-[#ff2bf1] shadow-[0_0_6px_#ff2bf1]" />
          </span>
        </button>
      </nav>
    </motion.header>
  );
}

function MobileMenu({ open, onClose }) {
  // Lock page scroll and allow Escape to close while the menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Same-page anchors: close first, then scroll once the panel has slid away.
  const go = (e, href) => {
    if (!href.startsWith("#")) return onClose();
    e.preventDefault();
    onClose();
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", href);
    }, 320);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-60">
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-[#05061c]/80 backdrop-blur-sm"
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
            className="absolute right-0 top-0 flex h-full w-[min(86vw,360px)] flex-col border-l border-[#ff2bf1]/40 bg-[#070826] bg-[radial-gradient(circle_at_100%_0%,rgba(255,43,241,0.22),transparent_40%),radial-gradient(circle_at_0%_100%,rgba(18,200,255,0.18),transparent_40%)] p-6 text-white shadow-[-20px_0_60px_rgba(255,43,241,0.2)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <span className="flex items-center gap-2">
                <Image alt="" width={512} height={512} className="h-8 w-8 rounded-full" src="/assets/mizvo-icon.png" />
                <span className="neon-brand text-lg font-black">Mizvo Live</span>
              </span>
              <button
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/5 text-2xl transition hover:rotate-90 hover:border-[#ff2bf1]"
                aria-label="Close navigation menu"
              >
                ×
              </button>
            </div>
            <nav className="mt-8 grid gap-2.5" aria-label="Mobile navigation">
              {mobileLinks.map(([href, label], i) => (
                <motion.div key={href} initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.05 }}>
                  <Link onClick={(e) => go(e, href)} href={href} className="neon-box block rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-base font-black">
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <a className="neon-btn mt-auto flex min-h-12 items-center justify-center rounded-full text-sm font-black uppercase tracking-wider" href={PLAY_URL}>
              Download
            </a>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Hero ---------- */
const liveChips = [
  ["🎤", "Party Room", "1.2K listening", "left-0 top-[18%] max-[560px]:left-0 max-[560px]:top-[8%]"],
  ["💝", "Gift sent!", "Rose × 99", "-right-2 top-[42%] max-[560px]:right-0"],
  ["🔥", "Trending", "Voice battle", "bottom-[12%] left-[4%] max-[560px]:bottom-[16%] max-[560px]:left-0"],
];

export default function Hero() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const phoneY = useTransform(scrollY, [0, 600], [0, 90]);
  const bgY = useTransform(scrollY, [0, 600], [0, 160]);

  return (
    <section id="home" className="relative min-h-svh overflow-hidden bg-[#070826] px-[clamp(20px,5vw,80px)] pb-24 pt-32 max-[560px]:pb-20 max-[560px]:pt-28">
      <Header onMenu={() => setOpen(true)} open={open} />

      {/* Aurora blobs in the logo colours */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0">
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />

      <div className="relative z-10 mx-auto grid max-w-300 grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] items-center gap-[clamp(32px,5vw,80px)] max-[960px]:grid-cols-1">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#12c8ff]/40 bg-[#12c8ff]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#12c8ff]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff2bf1]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff2bf1]" />
            </span>
            Voice rooms, gifts, friends &amp; pure live energy
          </motion.span>

          <h1 className="mt-7 font-black tracking-tight">
            <span className="-mx-6 -my-2 block overflow-hidden px-6 py-2">
              <motion.span
                className="block whitespace-nowrap text-[clamp(24px,2.9vw,44px)] leading-tight text-white/90 max-[960px]:text-[clamp(26px,5.4vw,44px)] max-[420px]:whitespace-normal"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.3, ease }}
              >
                Make new friends through
              </motion.span>
            </span>
            <span className="-mx-6 -my-3 block overflow-hidden px-6 py-3">
              <motion.span
                className="neon-gradient-text block text-[clamp(56px,7.6vw,108px)] leading-[1.02]"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.45, ease }}
              >
                your voice
              </motion.span>
            </span>
            <motion.span
              aria-hidden="true"
              className="mt-3 block h-1.5 w-40 origin-left rounded-full bg-[linear-gradient(90deg,#ff0bff,#3339c8,#0fb7ff)] shadow-[0_0_14px_#ff0bff]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.9, ease }}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="mt-6 max-w-140 text-[clamp(16px,1.8vw,19px)] leading-[1.7] text-white/75"
          >
            Mizvo Live brings real-time voice rooms, playful gifts, and warm communities into one electric social stage.
          </motion.p>

          <div id="download" className="mt-9 flex flex-wrap gap-2.5">
            {stores.map(([s, caption, href, icon], i) => (
              <motion.a
                key={s}
                href={href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.08 }}
                whileHover={{ y: -4 }}
                className={`flex min-h-15 items-center gap-2.5 whitespace-nowrap rounded-2xl px-4 py-2 max-[560px]:flex-1 ${
                  i === 0 ? "neon-btn" : "neon-box border border-white/15 bg-white/5 backdrop-blur-xl"
                }`}
              >
                {i === 0 ? <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#070826]/70">{icon}</span> : icon}
                <span className="text-left leading-tight">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-white/70">{caption}</span>
                  <span className="block text-base font-black">{s}</span>
                </span>
              </motion.a>
            ))}
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {["😎", "🥰", "🤩", "😄"].map((e) => (
                <span key={e} className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#070826] bg-[linear-gradient(135deg,#ff2bf1,#3339c8)] text-lg">
                  {e}
                </span>
              ))}
            </div>
            <p className="text-sm text-white/70">
              <strong className="neon-text-pink text-white">10M+</strong> possible friends waiting to talk
            </p>
          </motion.div>
        </div>

        {/* Phone with neon rings */}
        <div className="relative grid min-h-150 place-items-center max-[960px]:min-h-120 max-[560px]:min-h-100" aria-hidden="true">
          <motion.div
            className="neon-ring absolute aspect-square w-[min(100%,500px)] rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute aspect-square w-[min(78%,390px)] rounded-full border border-[#12c8ff]/40 shadow-[0_0_40px_rgba(18,200,255,0.35),inset_0_0_40px_rgba(18,200,255,0.2)]" />
          <motion.div style={{ y: phoneY }} className="relative z-10 w-[min(76%,380px)]">
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 80, rotate: -6 }}
              animate={{ opacity: 1, y: [0, -14, 0], rotate: 0 }}
              transition={{ opacity: { duration: 0.9, delay: 0.4 }, rotate: { duration: 0.9, delay: 0.4, ease }, y: { duration: 6, delay: 1.3, repeat: Infinity, ease: "easeInOut" } }}
            >
              <Image alt="" width={540} height={712} priority className="w-full drop-shadow-[0_0_40px_rgba(255,43,241,0.45)]" src="/assets/chat-rooms.png" />
              <span className="absolute left-1/2 top-[3%] flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#ff0bff] px-3 py-1 text-[11px] font-black uppercase tracking-widest shadow-[0_0_18px_#ff0bff]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" /> Live
              </span>
            </motion.div>
          </motion.div>
          <motion.div
            className="neon-box absolute -bottom-2 z-20 rounded-2xl border border-white/15 bg-[#070826]/75 px-4 py-1 backdrop-blur-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
          >
            <SoundWave />
          </motion.div>
          {liveChips.map(([icon, title, sub, pos], i) => (
            <Float key={title} delay={1 + i * 0.2} duration={4 + i * 0.7} className={`absolute z-20 ${pos}`}>
              <span className="neon-box flex items-center gap-3 rounded-2xl border border-white/15 bg-[#070826]/70 px-3.5 py-2.5 backdrop-blur-xl max-[560px]:gap-2 max-[560px]:rounded-xl max-[560px]:px-2 max-[560px]:py-1.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#ff2bf1,#3339c8)] text-lg max-[560px]:h-7 max-[560px]:w-7 max-[560px]:rounded-lg max-[560px]:text-sm">{icon}</span>
                <span className="text-left leading-tight">
                  <span className="block text-sm font-black max-[560px]:text-xs">{title}</span>
                  <span className="block text-xs text-white/60 max-[560px]:text-[10px]">{sub}</span>
                </span>
              </span>
            </Float>
          ))}
        </div>
      </div>

      <motion.a
        href="#overview"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 z-10 grid h-11 w-7 -translate-x-1/2 justify-items-center rounded-full border-2 border-white/30 pt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <motion.span className="h-2 w-1 rounded-full bg-[#ff2bf1] shadow-[0_0_8px_#ff2bf1]" animate={{ y: [0, 12, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />
      </motion.a>
      <div className="neon-line pointer-events-none absolute bottom-0 left-0 right-0" />

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
