import Image from "next/image";
import Link from "next/link";

const links = [
  ["/", "Home"],
  ["/privacy-policy", "Privacy Policy"],
  ["/terms", "Terms & Conditions"],
  ["/delete-account", "Delete Account"],
  ["/Salary-Policies", "Host Salary Policies"],
];

export default function Footer() {
  return (
    <footer className="relative bg-[#05061c] px-4 pb-8 pt-14 text-white sm:px-8">
      <div className="neon-line absolute left-0 right-0 top-0" />
      <div className="mx-auto flex max-w-300 flex-col items-center justify-between gap-8 md:flex-row md:items-start">
        <div className="text-center md:text-left">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image alt="Mizvo Live" width={512} height={512} className="neon-pulse h-12 w-12 rounded-full" src="/assets/mizvo-icon.png" />
            <span className="neon-brand text-2xl font-black">Mizvo Live</span>
          </Link>
          <p className="mt-4 max-w-80 text-sm leading-relaxed text-white/55">Make friends through your voice. Voice rooms, gifts, friends, and pure live energy.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm font-bold sm:grid-cols-3">
          {links.map(([href, label]) => (
            <Link key={href} className="text-white/70 transition hover:text-[#ff2bf1] hover:[text-shadow:0_0_10px_#ff2bf1]" href={href}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto mt-10 flex max-w-300 flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row">
        <p>© 2026 Mizvo Live. All rights reserved.</p>
        <p>
          Support:{" "}
          <a className="text-white/70 underline hover:text-[#12c8ff]" href="mailto:customer-service@megachat.live">
            customer-service@megachat.live
          </a>
        </p>
      </div>
    </footer>
  );
}
