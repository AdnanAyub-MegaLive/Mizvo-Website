"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SubpageNav({ className = "", buttonClass = "" }) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`flex items-center justify-between gap-3 ${className}`}
    >
      <Link className="flex min-w-0 items-center gap-2 font-black sm:gap-3" href="/">
        <Image alt="Mizvo Live" width={512} height={512} className="neon-pulse h-11 w-11 shrink-0 rounded-full object-contain sm:h-13 sm:w-13" src="/assets/mizvo-icon.png" />
        <span className="neon-brand truncate text-lg min-[380px]:text-xl">Mizvo Live</span>
      </Link>
      <Link
        className={`shrink-0 neon-box rounded-full border border-[#ff2bf1]/60 px-3 py-2 text-[10px] font-black uppercase transition hover:-translate-y-0.5 hover:bg-white/10 min-[380px]:px-4 min-[380px]:text-xs sm:px-5 sm:py-2.5 ${buttonClass}`}
        href="/"
      >
        Back home
      </Link>
    </motion.nav>
  );
}
