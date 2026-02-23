"use client";

import { ArrowRight, Phone } from "lucide-react";
import { useEffect, useRef } from "react";

const stats = [
  { value: "2,400+", label: "Listings" },
  { value: "1,800+", label: "Happy Clients" },
  { value: "15 Yrs", label: "Experience" },
];

export default function CTA() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 },
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - 64,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.6s cubic-bezier(.22,.68,0,1.2),
                      transform 0.6s cubic-bezier(.22,.68,0,1.2);
        }
        .reveal.is-visible { opacity: 1; transform: none; }
        .reveal:nth-child(1) { transition-delay: 0ms; }
        .reveal:nth-child(2) { transition-delay: 120ms; }

        .cta-dot-pattern {
          background-image: radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px);
          background-size: 22px 22px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .float-card { animation: float 4s ease-in-out infinite; }
        .float-card-2 { animation: float 4s ease-in-out infinite; animation-delay: 1.8s; }

        .cta-btn-primary {
          position: relative;
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .cta-btn-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: #EFF6FF;
          transform: translateY(100%);
          transition: transform 0.25s ease;
          z-index: 0;
        }
        .cta-btn-primary:hover::after { transform: translateY(0); }
        .cta-btn-primary:hover { box-shadow: 0 8px 24px rgba(0,0,0,0.15); transform: translateY(-1px); }
        .cta-btn-primary span, .cta-btn-primary svg { position: relative; z-index: 1; }

        .cta-btn-secondary {
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .cta-btn-secondary:hover {
          background: rgba(255,255,255,0.12);
          transform: translateY(-1px);
        }
      `}</style>

      <section
        ref={sectionRef}
        className="relative py-24 bg-[#2563EB] overflow-hidden"
      >
        {/* Dot pattern overlay */}
        <div className="cta-dot-pattern absolute inset-0 pointer-events-none" />

        {/* Soft glow blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full -translate-y-1/2 blur-3xl opacity-30 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-800 rounded-full translate-y-1/2 blur-3xl opacity-40 pointer-events-none" />

        {/* Floating stat cards */}
        <div className="float-card hidden lg:flex absolute left-12 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-4 flex-col gap-1">
          <p className="text-2xl font-extrabold text-white">2,400+</p>
          <p className="text-[12px] text-blue-200">Active Listings</p>
        </div>
        <div className="float-card-2 hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-4 flex-col gap-1">
          <p className="text-2xl font-extrabold text-white">4.9 ★</p>
          <p className="text-[12px] text-blue-200">Client Rating</p>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="reveal inline-flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-full px-3 py-1 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[12px] font-semibold text-white/90 uppercase tracking-widest">
              Start Your Journey
            </span>
          </div>

          {/* Heading */}
          <div className="reveal">
            <h2 className="text-3xl md:text-[2.6rem] font-extrabold text-white leading-tight tracking-tight mb-4">
              Ready to Find Your{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Dream Property?</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 10"
                  className="absolute -bottom-1 left-0 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7 Q75 2 150 7 Q225 12 298 7"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="text-blue-100 text-[15px] font-light leading-relaxed mb-8 max-w-lg mx-auto">
              Let our expert team guide you every step of the way — from first
              search to final handover.
            </p>

            {/* Stats row */}
            <div className="flex items-center justify-center gap-6 mb-10">
              {stats.map((s, i) => (
                <div key={s.label} className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-xl font-extrabold text-white leading-tight">
                      {s.value}
                    </p>
                    <p className="text-[11px] text-blue-200 mt-0.5">
                      {s.label}
                    </p>
                  </div>
                  {i < stats.length - 1 && (
                    <div className="w-px h-8 bg-white/20" />
                  )}
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "#contact")}
                className="cta-btn-primary inline-flex items-center justify-center gap-2 bg-white text-[#2563EB] text-[14px] font-bold px-8 py-3.5 rounded-xl shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span>Contact Our Experts</span>
              </a>
              <a
                href="#properties"
                onClick={(e) => handleSmoothScroll(e, "#properties")}
                className="cta-btn-secondary inline-flex items-center justify-center gap-2 border border-white/30 text-white text-[14px] font-medium px-8 py-3.5 rounded-xl"
              >
                Browse Listings
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
