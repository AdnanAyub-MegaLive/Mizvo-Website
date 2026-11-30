"use client";

import { motion } from "framer-motion";
import rows from "@/data/salary.json";
import { Reveal } from "./Motion";

const cols = [
  ["Lv", ""],
  ["Target Coins", ""],
  ["Amount USD", "text-right"],
  ["Agency %", ""],
  ["Agency USD", "text-right"],
  ["Reward", "text-right"],
];

const cellClass = [
  "font-semibold text-white",
  "font-medium text-white/80",
  "text-right font-semibold text-[#12c8ff]",
  "font-semibold text-[#12c8ff]",
  "text-right font-black text-[#ff2bf1]",
  "text-right text-[#12c8ff]",
];

export default function SalaryTable() {
  return (
    <Reveal
      delay={0.1}
      className="mt-7 overflow-hidden rounded-2xl border border-white/15 bg-[#0b0b30]/85 shadow-[0_24px_70px_rgba(7,2,26,0.3)] backdrop-blur-xl sm:mt-8 sm:rounded-3xl"
    >
      <div className="border-b border-white/12 px-5 py-4 sm:px-6">
        <h2 className="text-lg font-black sm:text-xl">Host Salary Schedule</h2>
        <p className="mt-1 text-sm text-white/65">
          Target Coins are divided by 90,000 to determine the Amount USD. Agency USD is calculated from that amount and the listed Agency percentage.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-170 border-collapse whitespace-nowrap text-left">
          <caption className="sr-only">Host salary and agency policy tiers, coin targets, base dollar amounts, rates, agency payouts, and rewards</caption>
          <thead className="bg-[linear-gradient(90deg,#2a0b7a,#3339c8,#0fb7ff)] text-xs uppercase tracking-[0.12em] text-white sm:text-sm">
            <tr>
              {cols.map(([c, align]) => (
                <th key={c} scope="col" className={`px-2 py-4 font-semibold ${align}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-sm sm:text-base">
            {rows.map((r, i) => (
              <motion.tr
                key={r[0]}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 10) * 0.04 }}
                className="transition-colors hover:bg-white/8"
              >
                {r.map((v, j) => (
                  <td key={j} className={`px-2 py-4 ${cellClass[j]}`}>
                    {v}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-white/10 px-5 py-3 text-xs leading-5 text-white/55 sm:px-6">On smaller screens, swipe horizontally to view the complete table.</p>
    </Reveal>
  );
}
