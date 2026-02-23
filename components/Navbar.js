"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#properties", label: "Properties" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const OFFSET = 72; // navbar height

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  // Scroll shadow + active section tracking
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);

      const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - OFFSET - 8) {
          setActiveSection(`#${id}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollTo = useCallback((e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    window.scrollTo({
      top: target.offsetTop - OFFSET + 1,
      behavior: "smooth",
    });
    setMenuOpen(false);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_12px_rgba(0,0,0,0.08)]"
            : "bg-white"
        }`}
        style={{ height: OFFSET }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* ── Logo ── */}
          <Link
            href="#home"
            onClick={(e) => scrollTo(e, "#home")}
            aria-label="PrimeEstates home"
            className="group flex items-center gap-2.5 focus-visible:outline-none"
          >
            <span className="relative flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#1a56db] shadow-md transition-transform duration-200 group-hover:scale-105">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-[18px] w-[18px]"
              >
                <path
                  d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V10.5z"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 21V13h6v8"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-[17px] font-extrabold tracking-tight text-gray-900">
              Prime<span className="text-[#1a56db]">Estates</span>
            </span>
          </Link>

          {/* ── Desktop nav ── */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={(e) => scrollTo(e, href)}
                    className={`relative px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a56db]/50 rounded-md ${
                      activeSection === href
                        ? "text-[#1a56db]"
                        : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    {label}
                    {activeSection === href && (
                      <span className="absolute inset-x-3.5 -bottom-px h-[2px] rounded-full bg-[#1a56db]" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Desktop CTAs ── */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              href="#contact"
              onClick={(e) => scrollTo(e, "#contact")}
              className="rounded-lg border border-gray-200 px-4 py-2 text-[13.5px] font-semibold text-gray-700 transition-all duration-150 hover:border-[#1a56db] hover:text-[#1a56db] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a56db]/50"
            >
              List Property
            </Link>
            <Link
              href="#contact"
              onClick={(e) => scrollTo(e, "#contact")}
              className="rounded-lg bg-[#1a56db] px-4 py-2 text-[13.5px] font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#1648c5] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a56db]/50 active:scale-[0.97]"
            >
              Get Started
            </Link>
          </div>

          {/* ── Hamburger ── */}
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden relative flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a56db]/50"
          >
            <span className="sr-only">{menuOpen ? "Close" : "Menu"}</span>
            <span aria-hidden="true" className="flex flex-col gap-[5px]">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`block h-[2px] rounded-full bg-current transition-all duration-300 origin-center ${
                    i === 0
                      ? menuOpen
                        ? "translate-y-[7px] rotate-45 w-5"
                        : "w-5"
                      : i === 1
                        ? menuOpen
                          ? "opacity-0 w-4"
                          : "w-4"
                        : menuOpen
                          ? "-translate-y-[7px] -rotate-45 w-5"
                          : "w-5"
                  }`}
                />
              ))}
            </span>
          </button>
        </div>
      </header>

      {/* ── Mobile menu overlay ── */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-gray-900/30 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Panel */}
        <nav
          aria-label="Mobile navigation"
          className={`absolute right-0 top-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Panel header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-5 h-[72px]">
            <span className="text-[15px] font-bold text-gray-900">
              Navigation
            </span>
            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a56db]/50"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Links */}
          <ul className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={(e) => scrollTo(e, href)}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-[14px] font-medium transition-colors ${
                    activeSection === href
                      ? "bg-blue-50 text-[#1a56db]"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  {activeSection === href && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1a56db] flex-shrink-0" />
                  )}
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA buttons */}
          <div className="border-t border-gray-100 p-4 grid grid-cols-2 gap-2.5">
            <Link
              href="#contact"
              onClick={(e) => scrollTo(e, "#contact")}
              className="rounded-lg border border-gray-200 py-2.5 text-center text-[13.5px] font-semibold text-gray-700 transition-colors hover:border-[#1a56db] hover:text-[#1a56db]"
            >
              List Property
            </Link>
            <Link
              href="#contact"
              onClick={(e) => scrollTo(e, "#contact")}
              className="rounded-lg bg-[#1a56db] py-2.5 text-center text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1648c5]"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
