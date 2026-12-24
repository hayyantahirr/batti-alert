"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  {
    label: "Home",
    href: "/",
    icon: (
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6.5h-5V21H4a1 1 0 01-1-1v-9.5z" />
    ),
  },
  {
    label: "Schedule",
    href: "/schedule",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
  },
  {
    label: "Bill",
    href: "/bill",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 7h8M8 11h8M8 15h5" />
      </>
    ),
  },
  {
    label: "Scan",
    href: "/scan",
    icon: (
      <>
        <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" />
        <path d="M7 12h10" />
      </>
    ),
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const menuOpen = openForPath === pathname;

  // Close mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setOpenForPath(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Scroll-based floating transition + reading progress bar
  useEffect(() => {
    let ticking = false;

    function updateScroll() {
      const y = window.scrollY || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;

      setScrolled(y > 24);
      setScrollProgress(progress);
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    }

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ease-out ${
        scrolled ? "px-3 pt-2.5 sm:px-6" : "px-0 pt-0"
      }`}
    >
      <div
        className={`relative mx-auto overflow-hidden transition-all duration-300 ease-out ${
          scrolled
            ? "max-w-5xl rounded-2xl border border-yellow-300/90 bg-white/95 shadow-lg shadow-yellow-200/50 backdrop-blur-xl sm:rounded-full"
            : "max-w-full border-b border-yellow-200/70 bg-white/95 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-300 ease-out ${
            scrolled
              ? "h-14 max-w-5xl px-3.5 sm:px-5"
              : "h-18 max-w-6xl px-4 sm:px-6 lg:px-8"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
            aria-label="BattiAlert Home"
          >
            <span
              className={`relative flex items-center justify-center rounded-xl bg-zinc-950 text-yellow-400 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-yellow-400 group-hover:text-zinc-950 ${
                scrolled ? "h-8 w-8 rounded-lg" : "h-10 w-10"
              }`}
            >
              <svg
                className={`animate-glow-bolt transition-all duration-300 ${
                  scrolled ? "h-4 w-4" : "h-5 w-5"
                }`}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span
                className={`font-extrabold tracking-tight text-zinc-950 transition-all duration-300 ${
                  scrolled ? "text-base" : "text-lg"
                }`}
              >
                Batti<span className="text-yellow-500">Alert</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — Exactly 4 Links inside cohesive pill track */}
          <nav
            className={`hidden items-center gap-1 rounded-full border p-1 transition-all duration-300 md:flex ${
              scrolled
                ? "border-yellow-200/80 bg-yellow-50/70"
                : "border-zinc-200/80 bg-zinc-50/80"
            }`}
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                    isActive
                      ? "bg-zinc-950 text-yellow-400 shadow-sm"
                      : "text-zinc-600 hover:bg-yellow-200/70 hover:text-zinc-950"
                  }`}
                >
                  <svg
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isActive
                        ? "text-yellow-400"
                        : "text-zinc-400 group-hover:scale-110 group-hover:text-zinc-900"
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {link.icon}
                  </svg>
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-yellow-400"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Subtle status indicator on desktop (synced with brand) */}
          <div className="hidden items-center gap-2 md:flex">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-all duration-300 ${
                scrolled
                  ? "border-yellow-300 bg-yellow-400/90 text-zinc-950"
                  : "border-yellow-200 bg-yellow-50 text-zinc-800"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                    scrolled ? "bg-zinc-950" : "bg-yellow-500"
                  }`}
                />
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    scrolled ? "bg-zinc-950" : "bg-yellow-500"
                  }`}
                />
              </span>
              {scrolled ? `${Math.round(scrollProgress)}%` : "Tariff A-1"}
            </span>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-yellow-200 bg-yellow-50 text-zinc-950 transition-colors hover:bg-yellow-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h12" />
              </svg>
            )}
          </button>
        </div>

        {/* Scroll Progress Bar */}
        <div aria-hidden="true" className="h-[2.5px] w-full bg-yellow-100/70">
          <div
            className="h-full bg-gradient-to-r from-yellow-400 via-yellow-500 to-zinc-950 transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className={`animate-slide-down mt-2 overflow-hidden rounded-2xl border border-yellow-300 bg-white/98 p-2.5 shadow-xl shadow-yellow-200/50 backdrop-blur-xl md:hidden ${
            scrolled ? "mx-auto max-w-5xl" : "mx-3"
          }`}
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpenForPath(null)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                    isActive
                      ? "bg-zinc-950 text-yellow-400"
                      : "text-zinc-800 hover:bg-yellow-50 hover:text-zinc-950"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <svg
                      className={`h-4 w-4 ${
                        isActive ? "text-yellow-400" : "text-zinc-500"
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {link.icon}
                    </svg>
                    {link.label}
                  </span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
