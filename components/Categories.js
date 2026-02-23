"use client";

import { Building2, Home, Store, Trees, ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

const categories = [
  {
    icon: Building2,
    title: "Apartments",
    description: "Urban living with premium city amenities and skyline views.",
    count: 320,
    accent: "from-blue-50 to-blue-100/60",
    hoverGlow: "hover:shadow-blue-200/60",
  },
  {
    icon: Home,
    title: "Villas",
    description: "Exclusive private estates with pools and manicured gardens.",
    count: 185,
    accent: "from-blue-50 to-blue-100/60",
    hoverGlow: "hover:shadow-blue-200/60",
  },
  {
    icon: Store,
    title: "Commercial",
    description: "Office and retail spaces in prime business districts.",
    count: 240,
    accent: "from-blue-50 to-blue-100/60",
    hoverGlow: "hover:shadow-blue-200/60",
  },
  {
    icon: Trees,
    title: "Land",
    description: "Prime plots ready for residential or commercial build.",
    count: 98,
    accent: "from-blue-50 to-blue-100/60",
    hoverGlow: "hover:shadow-blue-200/60",
  },
];

export default function Categories() {
  const sectionRef = useRef(null); // fixed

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

        .cat-card {
          transition: transform 0.3s cubic-bezier(.22,.68,0,1.2),
                      box-shadow 0.3s ease,
                      border-color 0.2s ease;
        }
        .cat-card:hover {
          transform: translateY(-5px);
        }

        .icon-wrap {
          transition: background 0.25s ease, transform 0.3s cubic-bezier(.22,.68,0,1.2);
        }
        .cat-card:hover .icon-wrap {
          background: #2563EB;
          transform: scale(1.1) rotate(-4deg);
        }
        .cat-card:hover .icon-wrap svg {
          color: white;
        }

        .cat-arrow {
          opacity: 0;
          transform: translateX(-4px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .cat-card:hover .cat-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .dot-pattern-sm {
          background-image: radial-gradient(circle, #2563EB22 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .count-pill {
          transition: background 0.25s ease, color 0.25s ease;
        }
        .cat-card:hover .count-pill {
          background: #2563EB;
          color: white;
        }
      `}</style>

      <section
        id="categories"
        ref={sectionRef}
        className="relative py-24 bg-white overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl opacity-50 pointer-events-none" />
        <div className="dot-pattern-sm absolute bottom-10 left-10 w-28 h-28 opacity-40 rounded-xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-14 reveal">
            <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
              <span className="text-[12px] font-semibold text-[#2563EB] uppercase tracking-widest">
                Browse by Type
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Property{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#2563EB]">Categories</span>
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
              </span>
            </h2>
            <p className="mt-3 text-[15px] text-gray-500 max-w-md mx-auto leading-relaxed">
              Whatever you're looking for, we have it. Explore by property type
              and find your match.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className={`cat-card reveal group border border-gray-100 rounded-2xl p-7 text-center cursor-pointer hover:border-[#2563EB]/40 hover:shadow-xl ${category.hoverGlow} bg-white`}
                >
                  <div className="icon-wrap w-14 h-14 bg-blue-50 rounded-2xl mx-auto mb-5 flex items-center justify-center">
                    <Icon
                      className="w-7 h-7 text-[#2563EB] transition-colors duration-250"
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="font-bold text-gray-900 text-[15px] mb-2">
                    {category.title}
                  </h3>

                  <p className="text-[12.5px] text-gray-400 leading-relaxed mb-5">
                    {category.description}
                  </p>

                  <div className="flex items-center justify-center gap-2">
                    <span className="count-pill text-[12px] font-semibold text-[#2563EB] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                      {category.count} listings
                    </span>
                    <ArrowRight className="cat-arrow w-3.5 h-3.5 text-[#2563EB]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
