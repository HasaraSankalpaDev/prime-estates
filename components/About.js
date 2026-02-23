"use client";

import { Check, ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

const features = [
  "Transparent pricing with zero hidden fees",
  "End-to-end legal and documentation support",
  "Dedicated agent for every client",
  "Post-sale support and property management",
];

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "1,800+", label: "Happy Clients" },
  { value: "2,400+", label: "Listings Closed" },
];

export default function About() {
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
        .reveal:nth-child(2) { transition-delay: 150ms; }

        .dot-pattern-sm {
          background-image: radial-gradient(circle, #2563EB22 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .about-img {
          transition: transform 0.6s ease;
        }
        .about-img-wrap:hover .about-img {
          transform: scale(1.03);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .float-card { animation: float 4s ease-in-out infinite; }

        .check-item {
          transition: transform 0.2s ease;
        }
        .check-item:hover {
          transform: translateX(4px);
        }
        .check-item:hover .check-icon {
          background: #2563EB;
        }
        .check-item:hover .check-icon svg {
          color: white;
        }
        .check-icon {
          transition: background 0.2s ease;
        }
        .check-icon svg {
          transition: color 0.2s ease;
        }

        .cta-btn {
          position: relative;
          overflow: hidden;
        }
        .cta-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: #1D4ED8;
          transform: translateX(-100%);
          transition: transform 0.25s ease;
          z-index: 0;
        }
        .cta-btn:hover::after { transform: translateX(0); }
        .cta-btn span, .cta-btn svg { position: relative; z-index: 1; }
      `}</style>

      <section
        id="about"
        ref={sectionRef}
        className="relative py-24 bg-gray-50 overflow-hidden"
      >
        {/* Background accents */}
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl opacity-50 pointer-events-none" />
        <div className="dot-pattern-sm absolute top-10 right-10 w-28 h-28 opacity-40 rounded-xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* ── Left: Image ── */}
            <div className="reveal about-img-wrap relative">
              {/* Dot grid accent */}
              <div className="dot-pattern-sm absolute -top-5 -left-5 w-28 h-28 opacity-50 rounded-xl pointer-events-none z-0" />

              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&q=85"
                  alt="Prime Estates Office"
                  className="about-img w-full h-[460px] object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>

              {/* Floating stat card */}
              <div className="float-card absolute -bottom-6 -right-4 bg-[#2563EB] text-white rounded-2xl px-6 py-4 shadow-xl">
                <p className="text-3xl font-extrabold leading-tight">15+</p>
                <p className="text-[12px] opacity-80 mt-0.5 font-medium">
                  Years of Excellence
                </p>
              </div>

              {/* Verified pill */}
              <div className="float-card absolute top-6 -right-4 bg-white border border-gray-100 rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-emerald-500"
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
                    Trusted Agency
                  </p>
                  <p className="text-[11px] text-gray-400">Since 2009</p>
                </div>
              </div>
            </div>

            {/* ── Right: Content ── */}
            <div className="reveal">
              {/* Label */}
              <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
                <span className="text-[12px] font-semibold text-[#2563EB] uppercase tracking-widest">
                  About Us
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight mb-4">
                Your Trusted{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#2563EB]">
                    Real Estate
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 10"
                    className="absolute -bottom-1 left-0 w-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 7 Q50 2 100 7 Q150 12 198 7"
                      stroke="#93C5FD"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                Partner
              </h2>

              {/* Body */}
              <p className="text-gray-500 text-[15px] leading-relaxed mb-3">
                Since 2009, Prime Estates has connected buyers, sellers, and
                renters with properties that match their lifestyle and
                investment goals.
              </p>
              <p className="text-gray-500 text-[15px] leading-relaxed mb-7">
                Our experienced team delivers transparent guidance, honest
                pricing, and dedicated support from search to handover.
              </p>

              {/* Mini stats row */}
              <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
                {stats.map((s, i) => (
                  <div key={s.label} className="flex items-center gap-6">
                    <div>
                      <p className="text-xl font-extrabold text-gray-900 leading-tight">
                        {s.value}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        {s.label}
                      </p>
                    </div>
                    {i < stats.length - 1 && (
                      <div className="w-px h-8 bg-gray-200" />
                    )}
                  </div>
                ))}
              </div>

              {/* Feature list */}
              <ul className="space-y-3 mb-8">
                {features.map((item, index) => (
                  <li
                    key={index}
                    className="check-item flex items-center gap-3 text-[13.5px] text-gray-600 cursor-default"
                  >
                    <span className="check-icon w-5 h-5 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                      <Check
                        className="w-3 h-3 text-[#2563EB]"
                        strokeWidth={2.5}
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "#contact")}
                className="cta-btn inline-flex items-center gap-2 bg-[#2563EB] text-white text-[14px] font-semibold px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
