"use client";

import { MapPin, Home, Landmark, Search, Star, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

const STATS = [
  { value: "2,400+", label: "Listings" },
  { value: "1,800+", label: "Happy Clients" },
  { value: "15 Yrs", label: "Experience" },
];

const BADGES = [
  { src: "https://randomuser.me/api/portraits/women/44.jpg", alt: "Client 1" },
  { src: "https://randomuser.me/api/portraits/men/32.jpg", alt: "Client 2" },
  { src: "https://randomuser.me/api/portraits/women/68.jpg", alt: "Client 3" },
];

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1 },
    );

    const els = heroRef.current?.querySelectorAll(".fade-up");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .fade-up {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.65s cubic-bezier(.22,.68,0,1.2), transform 0.65s cubic-bezier(.22,.68,0,1.2);
        }
        .fade-up.is-visible { opacity: 1; transform: none; }
        .fade-up:nth-child(1) { transition-delay: 0ms; }
        .fade-up:nth-child(2) { transition-delay: 100ms; }
        .fade-up:nth-child(3) { transition-delay: 200ms; }
        .fade-up:nth-child(4) { transition-delay: 320ms; }
        .fade-up:nth-child(5) { transition-delay: 440ms; }

        .search-input:focus { outline: none; border-color: #2563EB; background: #fff; }
        .search-select:focus { outline: none; border-color: #2563EB; background: #fff; }

        .hero-img-wrap { position: relative; }
        .hero-img-wrap::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #2563EB18 0%, transparent 60%);
          border-radius: 24px;
          z-index: 1;
          pointer-events: none;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .float-card { animation: float 4s ease-in-out infinite; }
        .float-card-2 { animation: float 4s ease-in-out infinite; animation-delay: 1.5s; }

        .dot-pattern {
          background-image: radial-gradient(circle, #2563EB22 1px, transparent 1px);
          background-size: 22px 22px;
        }
      `}</style>

      <section
        id="home"
        ref={heroRef}
        className="relative pt-[68px] min-h-screen bg-white flex items-center overflow-hidden"
      >
        {/* Subtle background accents */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50 rounded-full -translate-y-1/3 translate-x-1/3 blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl opacity-40 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 py-16 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* ── Left ── */}
            <div className="space-y-7">
              {/* Trust badge */}
              <div className="fade-up flex items-center gap-3">
                <div className="flex -space-x-2">
                  {BADGES.map((b) => (
                    <img
                      key={b.alt}
                      src={b.src}
                      alt={b.alt}
                      className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-100 rounded-full px-3 py-1">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-[12px] font-semibold text-amber-700">
                    4.9 · Trusted by 1,800+ families
                  </span>
                </div>
              </div>

              {/* Headline */}
              <div className="fade-up">
                <h1 className="text-[2.75rem] sm:text-[3.25rem] font-extrabold text-gray-900 leading-[1.1] tracking-tight">
                  Find Your{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10 text-[#2563EB]">
                      Dream Home
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 260 12"
                      className="absolute -bottom-1 left-0 w-full"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 8 Q65 2 130 8 Q195 14 258 8"
                        stroke="#93C5FD"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <br />
                  with Confidence
                </h1>
              </div>

              {/* Subtext */}
              <p className="fade-up text-gray-500 text-[15px] leading-relaxed max-w-[420px]">
                Browse thousands of verified listings across prime locations —
                apartments, villas, and commercial spaces, all in one place.
              </p>

              {/* Search card */}
              <div className="fade-up bg-white border border-gray-200 rounded-2xl shadow-[0_4px_32px_rgba(0,0,0,0.07)] p-5">
                <div className="grid sm:grid-cols-3 gap-3 mb-4">
                  {/* Location */}
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                      Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#2563EB]" />
                      <input
                        type="text"
                        placeholder="City or area"
                        className="search-input w-full pl-9 pr-3 py-2.5 text-[13.5px] border border-gray-200 rounded-lg bg-gray-50 transition-all text-gray-700 placeholder-gray-400"
                      />
                    </div>
                  </div>

                  {/* Property Type */}
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                      Property Type
                    </label>
                    <div className="relative">
                      <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#2563EB]" />
                      <select className="search-select w-full pl-9 pr-3 py-2.5 text-[13.5px] border border-gray-200 rounded-lg bg-gray-50 text-gray-600 appearance-none transition-all">
                        <option>All Types</option>
                        <option>Apartment</option>
                        <option>Villa</option>
                        <option>Commercial</option>
                        <option>Land</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                      Budget
                    </label>
                    <div className="relative">
                      <Landmark className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#2563EB]" />
                      <select className="search-select w-full pl-9 pr-3 py-2.5 text-[13.5px] border border-gray-200 rounded-lg bg-gray-50 text-gray-600 appearance-none transition-all">
                        <option>Any Budget</option>
                        <option>Under $200K</option>
                        <option>$200K – $500K</option>
                        <option>$500K – $1M</option>
                        <option>Above $1M</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[14px] font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-150 shadow-sm hover:shadow-md">
                  <Search className="w-4 h-4" />
                  Search Properties
                </button>
              </div>

              {/* Stats */}
              <div className="fade-up flex items-center gap-8">
                {STATS.map((s, i) => (
                  <div key={s.label} className="flex items-center gap-8">
                    <div>
                      <p className="text-[22px] font-extrabold text-gray-900 leading-tight">
                        {s.value}
                      </p>
                      <p className="text-[12px] text-gray-400 mt-0.5">
                        {s.label}
                      </p>
                    </div>
                    {i < STATS.length - 1 && (
                      <div className="w-px h-9 bg-gray-200" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ── Right image ── */}
            <div className="fade-up hero-img-wrap relative hidden lg:block">
              {/* Dot grid accent */}
              <div className="dot-pattern absolute -top-6 -left-6 w-36 h-36 opacity-60 rounded-xl pointer-events-none" />
              <div className="dot-pattern absolute -bottom-6 -right-6 w-36 h-36 opacity-60 rounded-xl pointer-events-none" />

              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=90"
                  alt="Luxury Home"
                  width={900}
                  height={580}
                  className="w-full h-[560px] object-cover"
                  priority
                />
              </div>

              {/* Verified card */}
              <div className="float-card absolute bottom-8 -left-6 bg-white rounded-2xl shadow-xl px-4 py-3.5 flex items-center gap-3 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-emerald-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[13px] font-bold text-gray-800">
                    100% Verified
                  </p>
                  <p className="text-[11px] text-gray-400">
                    Every listing checked
                  </p>
                </div>
              </div>

              {/* Price card */}
              <div className="float-card-2 absolute top-8 -right-5 bg-[#2563EB] text-white rounded-2xl shadow-xl px-5 py-4">
                <p className="text-[11px] font-medium opacity-70 mb-0.5 uppercase tracking-wide">
                  Avg. Price
                </p>
                <p className="text-2xl font-extrabold">$485K</p>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowRight className="w-3 h-3 opacity-70 rotate-[-45deg]" />
                  <span className="text-[11px] opacity-70">+12% this year</span>
                </div>
              </div>

              {/* New listing pill */}
              <div className="absolute top-1/2 -left-5 -translate-y-1/2 bg-white border border-gray-100 rounded-full shadow-lg px-3.5 py-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[12px] font-semibold text-gray-700">
                  24 new listings today
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
