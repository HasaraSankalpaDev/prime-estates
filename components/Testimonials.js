"use client";

import { Star, Quote } from "lucide-react";
import { useEffect, useRef } from "react";

const testimonials = [
  {
    rating: 5,
    text: "Prime Estates made the entire home-buying process seamless. Their team was proactive, professional, and genuinely cared about finding the right home for us.",
    name: "Sarah Johnson",
    role: "Homeowner, California",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
  },
  {
    rating: 5,
    text: "Sold my Manhattan condo in 3 weeks above asking price. Their marketing strategy was sharp and the negotiation support was invaluable. Highly recommend!",
    name: "Marcus Williams",
    role: "Property Seller, New York",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
  },
  {
    rating: 5,
    text: "As an investor, I needed someone who understood ROI. Prime Estates delivered beyond expectations — their property management service is truly world-class.",
    name: "Priya Sharma",
    role: "Investor, Florida",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=80&q=80",
  },
];

export default function Testimonials() {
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

        .dot-pattern-sm {
          background-image: radial-gradient(circle, #2563EB22 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .testi-card {
          transition: transform 0.3s cubic-bezier(.22,.68,0,1.2),
                      box-shadow 0.3s ease,
                      border-color 0.2s ease;
        }
        .testi-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 50px rgba(37,99,235,0.10);
          border-color: rgba(37,99,235,0.2);
        }

        .quote-icon {
          transition: background 0.25s ease;
        }
        .testi-card:hover .quote-icon {
          background: #2563EB;
          color: white;
        }
        .quote-icon {
          transition: background 0.25s ease, color 0.25s ease;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .float-card { animation: float 4s ease-in-out infinite; }
      `}</style>

      <section
        id="testimonials"
        ref={sectionRef}
        className="relative py-24 bg-gray-50 overflow-hidden"
      >
        {/* Background accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl opacity-50 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-50 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl opacity-40 pointer-events-none" />
        <div className="dot-pattern-sm absolute top-10 left-10 w-28 h-28 opacity-40 rounded-xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-14 reveal">
            <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
              <span className="text-[12px] font-semibold text-[#2563EB] uppercase tracking-widest">
                Client Stories
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
              What Our{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#2563EB]">
                  Clients Say
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 10"
                  className="absolute -bottom-1 left-0 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7 Q55 2 110 7 Q165 12 218 7"
                    stroke="#93C5FD"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-3 text-[15px] text-gray-500 max-w-md mx-auto leading-relaxed">
              Real stories from real clients — discover why thousands trust
              Prime Estates.
            </p>

            {/* Aggregate rating badge */}
            <div className="float-card inline-flex items-center gap-2.5 bg-white border border-gray-100 rounded-2xl shadow-md px-4 py-2.5 mt-5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <span className="text-[13px] font-bold text-gray-800">4.9</span>
              <div className="w-px h-4 bg-gray-200" />
              <span className="text-[12px] text-gray-400">
                Based on 1,800+ reviews
              </span>
            </div>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testi-card reveal bg-white border border-gray-100 rounded-2xl p-6 flex flex-col"
              >
                {/* Top row: stars + quote icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>
                  <div className="quote-icon w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Quote
                      className="w-4 h-4 text-[#2563EB]"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* Quote text */}
                <p className="text-[13.5px] text-gray-500 leading-relaxed mb-6 flex-1 font-light">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-50"
                  />
                  <div>
                    <p className="text-[13.5px] font-bold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-[11.5px] text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                      Verified
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
