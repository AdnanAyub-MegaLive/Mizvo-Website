import Image from "next/image";
import Link from "next/link";

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.megachat.megalive";
const EMAIL = "customer-service@megachat.live";

const columns = [
  {
    title: "Explore",
    links: [
      ["/#home", "Home"],
      ["/#overview", "Overview"],
      ["/#features", "Features"],
      ["/#agency-rewards", "Agency Reward"],
      ["/#about", "About us"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["/privacy-policy", "Privacy Policy"],
      ["/terms", "Terms & Conditions"],
      ["/delete-account", "Delete Account"],
      ["/Salary-Policies", "Host Salary Policies"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#05061c] text-white">
      <div className="neon-line absolute left-0 right-0 top-0" />
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-[#ff0bff] opacity-15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#0fb7ff] opacity-15 blur-[100px]" />

      <div className="relative mx-auto max-w-300 px-[clamp(20px,5vw,40px)] pt-16">
        <div className="grid grid-cols-[1.3fr_0.8fr_1fr_1.5fr] gap-10 max-[960px]:grid-cols-2 max-[560px]:gap-x-6 max-[560px]:gap-y-8">
          {/* Brand */}
          <div className="max-[960px]:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image alt="Mizvo Live" width={512} height={512} className="neon-pulse h-12 w-12 rounded-full" src="/assets/mizvo-icon.png" />
              <span className="neon-brand text-2xl font-black">Mizvo Live</span>
            </Link>
            <p className="mt-4 max-w-80 text-sm leading-relaxed text-white/60">
              Make friends through your voice. Voice rooms, gifts, friends, and pure live energy.
            </p>
            <a href={PLAY_URL} className="neon-btn mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-wider">
              ▶ Get it on Google Play
            </a>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#12c8ff]">{col.title}</p>
              <ul className="mt-5 grid gap-3 text-sm">
                {col.links.map(([href, label]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group inline-flex items-center gap-2 text-white/70 transition hover:text-white"
                    >
                      <span className="h-px w-0 bg-[#ff2bf1] shadow-[0_0_6px_#ff2bf1] transition-all duration-300 group-hover:w-3" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Support */}
          <div className="max-[560px]:col-span-2">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#12c8ff]">Support</p>
            <div className="neon-box mt-5 rounded-2xl border border-white/10 bg-white/4 p-5">
              <p className="text-sm text-white/60">Questions or account help? We&apos;re here for you.</p>
              <a href={`mailto:${EMAIL}`} className="mt-3 block break-words text-[13px] font-bold text-white transition hover:text-[#ff2bf1]">
                ✉ {EMAIL}
              </a>
            </div>
          </div>
        </div>

        {/* Giant outlined wordmark */}
        <p
          aria-hidden="true"
          className="pointer-events-none mt-14 select-none text-center text-[clamp(56px,15vw,200px)] font-black leading-[0.8] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,43,241,0.35)] [text-shadow:0_0_40px_rgba(152,16,180,0.35)]"
        >
          Mizvo Live
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row">
          <p>© 2026 Mizvo Live. All rights reserved.</p>
          <a href="#" className="flex items-center gap-1.5 transition hover:text-white">
            Back to top <span className="text-[#ff2bf1]">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
