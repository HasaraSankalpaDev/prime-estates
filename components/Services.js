"use client";

import { Search, Landmark, Home, Building2, ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

const services = [
  {
    icon: Search,
    title: "Buying Assistance",
    description:
      "Expert guidance from property search through to closing, every step of the way.",
    stat: "500+ buyers helped",
  },
  {
    icon: Landmark,
    title: "Selling Property",
    description:
      "Maximize property value with our strategic marketing and expert negotiation.",
    stat: "Avg. 97% asking price",
  },
  {
    icon: Home,
    title: "Rental Services",
    description:
      "Find the ideal rental or list yours with full tenant screening and support.",
    stat: "1,200+ rentals placed",
  },
  {
    icon: Building2,
    title: "Property Management",
    description:
      "Hands-off ownership with full asset and property management solutions.",
    stat: "300+ managed units",
  },
];

export default function Services() {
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
        .reveal:nth-child(2) { transition-delay: 80ms; }
        .reveal:nth-child(3) { transition-delay: 160ms; }
        .reveal:nth-child(4) { transition-delay: 240ms; }

        .dot-pattern-sm {
          background-image: radial-gradient(circle, #2563EB22 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .svc-card {
          transition: transform 0.3s cubic-bezier(.22,.68,0,1.2),
                      box-shadow 0.3s ease,
                      border-color 0.2s ease;
        }
        .svc-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 50px rgba(37,99,235,0.10);
          border-color: rgba(37,99,235,0.25);
        }

        .svc-icon {
          transition: background 0.25s ease, transform 0.3s cubic-bezier(.22,.68,0,1.2);
        }
        .svc-card:hover .svc-icon {
          background: #2563EB;
          transform: scale(1.1) rotate(-4deg);
        }
        .svc-card:hover .svc-icon svg {
          color: white;
        }
        .svc-icon svg {
          transition: color 0.25s ease;
        }

        .svc-arrow {
          opacity: 0;
          transform: translateX(-4px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .svc-card:hover .svc-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .svc-stat {
          transition: background 0.25s ease, color 0.25s ease;
        }
        .svc-card:hover .svc-stat {
          background: #2563EB;
          color: white;
          border-color: #2563EB;
        }
      `}</style>

      <section
        id="services"
        ref={sectionRef}
        className="relative py-24 bg-white overflow-hidden"
      >
        {/* Background accents */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-50 rounded-full -translate-y-1/2 -translate-x-1/3 blur-3xl opacity-50 pointer-events-none" />
        <div className="dot-pattern-sm absolute bottom-10 right-10 w-28 h-28 opacity-40 rounded-xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-14 reveal">
            <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
              <span className="text-[12px] font-semibold text-[#2563EB] uppercase tracking-widest">
                What We Offer
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Our{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#2563EB]">Services</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 160 10"
                  className="absolute -bottom-1 left-0 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7 Q40 2 80 7 Q120 12 158 7"
                    stroke="#93C5FD"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-3 text-[15px] text-gray-500 max-w-md mx-auto leading-relaxed">
              From your first search to long-term ownership — we're with you at
              every stage.
            </p>
          </div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="svc-card reveal bg-white border border-gray-100 rounded-2xl p-6 cursor-pointer"
                >
                  {/* Icon */}
                  <div className="svc-icon w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-5">
                    <Icon
                      className="w-6 h-6 text-[#2563EB]"
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-gray-900 text-[15px] mb-2">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[12.5px] text-gray-400 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Stat + arrow */}
                  <div className="flex items-center justify-between">
                    <span className="svc-stat text-[11.5px] font-semibold text-[#2563EB] bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">
                      {service.stat}
                    </span>
                    <ArrowRight className="svc-arrow w-3.5 h-3.5 text-[#2563EB]" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA strip */}
          <div className="reveal mt-14 bg-[#2563EB] rounded-2xl px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-blue-200">
            <div>
              <p className="text-white font-bold text-lg leading-tight">
                Not sure which service you need?
              </p>
              <p className="text-blue-200 text-sm mt-0.5">
                Our team will walk you through the right path for your
                situation.
              </p>
            </div>
            <a
              href="#contact"
              className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-[#2563EB] font-semibold text-sm px-5 py-3 rounded-xl hover:bg-blue-50 transition-colors shadow-sm"
            >
              Book a Free Consultation
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
