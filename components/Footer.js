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
    <footer className="bg-[#07021a] px-4 py-10 text-center text-white sm:px-8">
      <nav aria-label="Footer" className="mx-auto flex max-w-295 flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-bold">
        {links.map(([href, label]) => (
          <Link key={href} className="text-white/80 transition hover:text-[#ff4fd8]" href={href}>
            {label}
          </Link>
        ))}
      </nav>
      <p className="mt-5 text-xs text-white/55">
        Support:{" "}
        <a className="underline hover:text-[#ff4fd8]" href="mailto:customer-service@megachat.live">
          customer-service@megachat.live
        </a>
      </p>
      <p className="mt-2 text-xs text-white/45">© 2026 Mizvo Live. All rights reserved.</p>
    </footer>
  );
}
