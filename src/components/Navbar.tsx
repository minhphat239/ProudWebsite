import { useEffect, useState } from "react";
import { Logo, btnPrimary } from "./ui";
import { DOWNLOAD_URL } from "../config";
import { IconDownload } from "./icons";

const links = [
  { href: "#features", label: "Tính năng" },
  { href: "#showcase", label: "Demo" },
  { href: "#install", label: "Cài đặt" },
  { href: "#license", label: "License" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
          scrolled ? "glass" : "border border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-3">
          <Logo className="h-10 w-10" />
          <span className="text-lg font-extrabold tracking-tight text-stone-900">
            Proud
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-xl px-4 py-2 text-sm font-semibold text-stone-700 transition hover:bg-white/70 hover:text-crimson"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnPrimary} hidden px-5 py-2.5 text-sm sm:inline-flex`}
          >
            <IconDownload className="h-4 w-4" />
            Tải về
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="glass grid h-10 w-10 place-items-center rounded-xl md:hidden"
            aria-label="Mở menu"
            aria-expanded={open}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-crimson-deep" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-stone-700 hover:bg-white/70 hover:text-crimson"
            >
              {l.label}
            </a>
          ))}
          <a
            href={DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={`${btnPrimary} mt-2 w-full text-sm`}
          >
            <IconDownload className="h-4 w-4" />
            Tải về
          </a>
        </div>
      )}
    </header>
  );
}
