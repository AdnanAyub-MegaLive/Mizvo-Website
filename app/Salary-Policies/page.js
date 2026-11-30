import SubpageNav from "@/components/SubpageNav";
import { Reveal } from "@/components/Motion";
import SalaryTable from "@/components/SalaryTable";

export const metadata = { title: "Host Salary Policies – Mizvo Live" };

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_15%_0%,rgba(124,58,237,0.25),transparent_20%),radial-gradient(circle_at_90%_17%,rgba(217,70,239,0.2),transparent_24%),linear-gradient(145deg,#070826_0%,#14105a_48%,#3339c8_100%)] px-3 py-4 text-white min-[380px]:px-4 sm:px-8 sm:py-6 lg:py-10">
      <section className="mx-auto max-w-295">
        <SubpageNav className="mb-5 sm:mb-8" buttonClass="bg-white/10 hover:border-[#12c8ff] hover:bg-white/15" />
        <Reveal
          as="header"
          className="neon-box relative overflow-hidden rounded-3xl border border-[#12c8ff]/55 bg-[#070826] bg-[radial-gradient(circle_at_84%_12%,rgba(124,58,237,0.30),transparent_28%),radial-gradient(circle_at_12%_105%,rgba(217,70,239,0.28),transparent_35%)] px-4 py-9 text-center shadow-[0_24px_70px_rgba(7,2,26,0.35)] min-[380px]:px-5 sm:rounded-4xl sm:p-12"
        >
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[72px_72px] opacity-30" />
          <div className="relative">
            <p className="mb-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#12c8ff] sm:text-xs sm:tracking-[0.3em]">Mizvo Live</p>
            <h1 className="neon-text text-[clamp(32px,9vw,72px)] font-black leading-[1.02]">
              Host <span className="neon-gradient-text">Salary</span> Policies
            </h1>
            <p className="mx-auto mt-5 inline-flex rounded-full border border-[#ff2bf1]/60 bg-[#ff2bf1]/10 px-4 py-2 text-sm font-black text-[#ff2bf1] shadow-[0_0_28px_rgba(217,70,239,0.12)] sm:text-base">
              Salary calculation: 90,000 Target Coins = 1 USD
            </p>
            <div className="mx-auto mt-3 flex max-w-190 flex-col items-center justify-center gap-2 text-xs font-bold text-white/75 sm:flex-row sm:text-sm">
              <span className="uppercase tracking-[0.14em] text-[#12c8ff]">Recharge rules</span>
              <span className="hidden text-white/30 sm:inline" aria-hidden="true">•</span>
              <span>
                Through Agents: <strong className="text-white">1 USD = 50,000 Coins</strong>
              </span>
              <span className="hidden text-white/30 sm:inline" aria-hidden="true">•</span>
              <span>
                Through Google: <strong className="text-white">1 USD = 42,000 Coins</strong>
              </span>
            </div>
            <p className="mx-auto mt-5 max-w-190 text-sm leading-6 text-white/75 sm:mt-6 sm:text-base sm:leading-7">
              Review the Host Salary and Agency tiers, coin targets, and applicable payouts available through Mizvo Live.
            </p>
          </div>
        </Reveal>

        <SalaryTable />

        <Reveal
          as="section"
          className="mt-7 rounded-2xl border border-[#ff2bf1]/45 bg-[#0b0b30] bg-[radial-gradient(circle_at_92%_15%,rgba(217,70,239,0.24),transparent_28%)] p-5 shadow-[0_20px_55px_rgba(7,2,26,0.25)] sm:mt-8 sm:rounded-3xl sm:p-7"
          aria-labelledby="room-owner-reward"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#12c8ff] sm:text-xs">Room policy</p>
          <h2 id="room-owner-reward" className="mt-2 text-2xl font-black sm:text-3xl">Room Owner Reward</h2>
          <p className="mt-3 max-w-220 text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
            Once a room reaches the Entry Level target of <strong className="text-[#ff2bf1]">450,000 Diamonds</strong>, the room owner earns a reward equal to{" "}
            <strong className="text-[#ff2bf1]">2% of the total gifting in that room</strong>.
          </p>
        </Reveal>
        <Reveal
          as="section"
          delay={0.1}
          className="mt-5 rounded-2xl border border-[#12c8ff]/40 bg-[#0b0b30] bg-[radial-gradient(circle_at_8%_8%,rgba(124,58,237,0.21),transparent_28%)] p-5 shadow-[0_20px_55px_rgba(7,2,26,0.25)] sm:mt-6 sm:rounded-3xl sm:p-7"
          aria-labelledby="game-rewards"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#12c8ff] sm:text-xs">Game policy</p>
          <h2 id="game-rewards" className="mt-2 text-2xl font-black sm:text-3xl">More Ways to Win</h2>
          <p className="mt-3 max-w-220 text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
            Mizvo Live is built to offer game rewards unlike anything you have witnessed in the market.{" "}
            <strong className="text-[#12c8ff]">10% of the overall gifting target</strong> is allocated to be rewarded back to users through games.
          </p>
        </Reveal>
      </section>
    </main>
  );
}
