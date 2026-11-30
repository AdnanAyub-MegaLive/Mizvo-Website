import SubpageNav from "@/components/SubpageNav";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Delete Account – Mizvo Live" };

const steps = [
  ["Send a request", 'Email customer-service@megachat.live with the subject "Delete my account". Send it from the email address linked to your account, or include your Mizvo Live user ID.'],
  ["Verification", "We may ask you to confirm that you own the account before deleting it."],
  ["Deletion", "We delete your profile, posts, messages, photos, and other account data within 30 days of confirming your request."],
  ["What we keep", "Transaction, wallet, payout, and moderation records may be kept for up to [X] years where the law, accounting, fraud prevention, or safety requires it. These records are not used for any other purpose."],
  ["Balances", "Unused Coins, Diamonds, VIP membership, and other virtual items are permanently lost when the account is deleted and cannot be refunded or restored."],
];

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[linear-gradient(130deg,#070826_0%,#2a0b7a_42%,#3339c8_70%,#0fb7ff_100%)] px-3 py-4 text-white min-[380px]:px-4 sm:px-8 sm:py-6 lg:py-10">
      <SubpageNav className="mx-auto mb-5 max-w-295 sm:mb-8" />
      <div className="mx-auto max-w-295 space-y-7">
        <Reveal as="header" className="neon-box rounded-3xl border border-[#ff2bf1] bg-[#070826] px-4 py-8 text-center sm:rounded-4xl sm:p-12">
          <p className="mb-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#ff2bf1] sm:text-xs sm:tracking-[0.3em]">Account</p>
          <h1 className="neon-text text-[clamp(30px,9vw,64px)] font-black leading-[1.05]">
            Delete your <span className="neon-gradient-text">Mizvo Live</span> account
          </h1>
          <p className="mx-auto mt-5 max-w-190 text-sm leading-6 text-white/72 sm:text-base sm:leading-7">
            This page explains how to delete your Mizvo Live app account and what happens to your data.
          </p>
        </Reveal>
        <Reveal as="section" delay={0.1} className="rounded-2xl border border-[#b31fcf]/35 bg-[#0b0b30] p-4 min-[380px]:p-5 sm:rounded-3xl sm:p-8">
          <div className="space-y-7 sm:space-y-8">
            {steps.map(([title, text], i) => (
              <Reveal key={title} y={20} x={-20} delay={0.15 + i * 0.08}>
                <h2 className="mb-2 text-base font-black min-[380px]:text-lg sm:text-xl">
                  {i + 1}. {title}
                </h2>
                <p className="text-[15px] leading-7 text-white/72 sm:text-base sm:leading-8">{text}</p>
              </Reveal>
            ))}
          </div>
          <a
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full neon-pulse bg-[linear-gradient(135deg,#7e22ce,#ec4899)] px-6 text-sm font-black uppercase text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(236,72,153,0.35)]"
            href="mailto:customer-service@megachat.live?subject=Delete%20my%20account"
          >
            Email a deletion request
          </a>
        </Reveal>
      </div>
      <div className="-mx-3 -mb-4 mt-10 min-[380px]:-mx-4 sm:-mx-8 sm:-mb-6 lg:-mb-10">
        <Footer />
      </div>
    </main>
  );
}
