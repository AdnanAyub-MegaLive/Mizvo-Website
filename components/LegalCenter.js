"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import legal from "@/data/legal.json";
import SubpageNav from "./SubpageNav";
import Footer from "./Footer";
import { Reveal } from "./Motion";

const tabs = [
  { key: "privacy", id: "privacy-policy", label: "Privacy Policy", path: "/privacy-policy" },
  { key: "terms", id: "terms-and-conditions", label: "Terms & Conditions", path: "/terms" },
];

export default function LegalCenter({ initial = "privacy" }) {
  const [active, setActive] = useState(initial);
  const tab = tabs.find((t) => t.key === active);

  // Keep the browser tab title in sync with the selected document.
  useEffect(() => {
    window.document.title = `${tab.label} – Mizvo Live`;
  }, [tab.label]);

  const select = (t) => {
    setActive(t.key);
    window.history.replaceState(null, "", t.path);
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_21%_12%,rgba(255,255,255,0.18),transparent_12%),radial-gradient(circle_at_78%_22%,rgba(168,85,247,0.30),transparent_24%),linear-gradient(130deg,#070826_0%,#2a0b7a_42%,#3339c8_70%,#0fb7ff_100%)] bg-size-[180%_180%] px-3 py-4 text-white min-[380px]:px-4 sm:px-8 sm:py-6 lg:py-10">
      <SubpageNav className="mx-auto mb-5 max-w-295 sm:mb-8" />
      <div className="mx-auto max-w-295 space-y-7">
        <Reveal
          as="header"
          className="neon-box overflow-hidden rounded-3xl border border-[#b31fcf]/60 bg-[#070826] bg-[radial-gradient(circle_at_50%_0%,rgba(147,51,234,0.42),transparent_55%)] px-4 py-8 text-center min-[380px]:px-5 sm:rounded-4xl sm:p-12"
        >
          <p className="mb-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#ff2bf1] sm:text-xs sm:tracking-[0.3em]">Legal center</p>
          <h1 className="neon-text wrap-break-word text-[clamp(30px,9vw,72px)] font-black leading-[1.02]">
            Privacy Policy
            <br />
            <span className="neon-gradient-text">&amp; Terms and Conditions</span>
          </h1>
          <p className="mx-auto mt-5 max-w-190 text-sm leading-6 text-white/72 sm:mt-6 sm:text-base sm:leading-7">
            Learn how Mizvo Live protects your information and review the rules that apply when using our services.
          </p>
          <p className="mt-4 text-sm text-white/72">Effective July 12, 2026</p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="grid grid-cols-2 gap-2 rounded-2xl border border-[#b31fcf]/35 bg-[#0b0b30] p-2 min-[380px]:gap-3 min-[380px]:p-3 sm:rounded-3xl sm:p-4"
          role="tablist"
          aria-label="Legal documents"
        >
          {tabs.map((t) => {
            const on = t.key === active;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={t.id}
                onClick={() => select(t)}
                className={`relative min-h-12 rounded-xl border px-2 py-3 text-center text-xs font-black uppercase leading-tight transition hover:-translate-y-0.5 min-[380px]:text-sm sm:min-h-14 sm:rounded-2xl sm:px-6 sm:py-4 sm:text-lg sm:tracking-wider ${
                  on ? "border-[#ff2bf1] text-[#08021a] shadow-[0_10px_30px_rgba(236,72,153,0.25)]" : "border-[#b31fcf]/45 bg-[#070826] text-[#ff2bf1] hover:border-[#ff2bf1]"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="legal-tab"
                    className="absolute inset-0 rounded-xl bg-[linear-gradient(135deg,#7e22ce,#ec4899)] sm:rounded-2xl"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </Reveal>

        <div role="tabpanel" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.section
              key={tab.key}
              id={tab.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="min-w-0 scroll-mt-6 rounded-2xl border border-[#b31fcf]/35 bg-[#0b0b30] p-4 min-[380px]:p-5 sm:rounded-3xl sm:p-8"
            >
              <h2 className="mb-6 wrap-break-word neon-text-pink text-2xl font-black text-[#ff2bf1] min-[380px]:text-3xl sm:mb-8 sm:text-4xl">{tab.label}</h2>
              <div className="space-y-7 sm:space-y-8">
                {legal[tab.key].map((s, i) => (
                  <Reveal key={s.title} y={20} delay={Math.min(i, 4) * 0.04}>
                    <h3 className="mb-2 wrap-break-word text-base font-black min-[380px]:text-lg sm:text-xl">
                      {i + 1}. {s.title}
                    </h3>
                    {s.body.map((p) => (
                      <p key={p} className="wrap-break-word text-[15px] leading-7 text-white/72 sm:text-base sm:leading-8">
                        {p}
                      </p>
                    ))}
                  </Reveal>
                ))}
              </div>
            </motion.section>
          </AnimatePresence>
        </div>
      </div>
      <div className="-mx-3 -mb-4 mt-10 min-[380px]:-mx-4 sm:-mx-8 sm:-mb-6 lg:-mb-10">
        <Footer />
      </div>
    </main>
  );
}
