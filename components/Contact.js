"use client";

import { MapPin, Phone, Mail, Clock, ArrowRight, Send } from "lucide-react";
import { useEffect, useRef } from "react";

const infoItems = [
  {
    icon: MapPin,
    title: "Office Address",
    lines: ["1234 Luxury Lane, Suite 500", "Beverly Hills, CA 90210"],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+1 (800) 555-PRIME", "+1 (310) 555-9999"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["hello@primeestates.com", "support@primeestates.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon – Fri: 9:00 AM – 6:00 PM", "Saturday: 10:00 AM – 4:00 PM"],
  },
];

function InfoItem({ icon: Icon, title, lines }) {
  return (
    <div className="info-item flex items-start gap-4 p-4 rounded-2xl border border-gray-100 bg-white transition-all duration-200 cursor-default">
      <div className="info-icon w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 transition-all duration-250">
        <Icon
          className="w-5 h-5 text-[#2563EB] transition-colors duration-250"
          strokeWidth={1.5}
        />
      </div>
      <div>
        <p className="text-[13px] font-bold text-gray-800 mb-0.5">{title}</p>
        {lines.map((line, i) => (
          <p key={i} className="text-[12px] text-gray-400 leading-relaxed">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.1 },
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
        .reveal:nth-child(2) { transition-delay: 120ms; }
        .reveal:nth-child(3) { transition-delay: 200ms; }

        .dot-pattern-sm {
          background-image: radial-gradient(circle, #2563EB22 1px, transparent 1px);
          background-size: 20px 20px;
        }

        /* Input focus */
        .contact-input {
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .contact-input:focus {
          outline: none;
          border-color: #2563EB;
          box-shadow: 0 0 0 3px rgba(37,99,235,0.08);
          background: #fff;
        }

        /* Info card hover */
        .info-item {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.2s ease;
        }
        .info-item:hover {
          transform: translateX(4px);
          box-shadow: 0 4px 20px rgba(37,99,235,0.08);
          border-color: rgba(37,99,235,0.2);
        }
        .info-item:hover .info-icon {
          background: #2563EB;
        }
        .info-item:hover .info-icon svg {
          color: white;
        }

        /* Submit button */
        .submit-btn {
          position: relative;
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .submit-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: #1D4ED8;
          transform: translateX(-100%);
          transition: transform 0.25s ease;
          z-index: 0;
        }
        .submit-btn:hover::after { transform: translateX(0); }
        .submit-btn:hover { box-shadow: 0 6px 20px rgba(37,99,235,0.3); transform: translateY(-1px); }
        .submit-btn span, .submit-btn svg { position: relative; z-index: 1; }
      `}</style>

      <section
        id="contact"
        ref={sectionRef}
        className="relative py-24 bg-white overflow-hidden"
      >
        {/* Background accents */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-50 rounded-full translate-y-1/2 translate-x-1/3 blur-3xl opacity-50 pointer-events-none" />
        <div className="absolute top-0 left-0 w-80 h-80 bg-blue-50 rounded-full -translate-y-1/2 -translate-x-1/3 blur-3xl opacity-40 pointer-events-none" />
        <div className="dot-pattern-sm absolute top-12 right-12 w-28 h-28 opacity-40 rounded-xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-14 reveal">
            <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
              <span className="text-[12px] font-semibold text-[#2563EB] uppercase tracking-widest">
                Get in Touch
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Let's{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#2563EB]">
                  Start a Conversation
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 340 10"
                  className="absolute -bottom-1 left-0 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7 Q85 2 170 7 Q255 12 338 7"
                    stroke="#93C5FD"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-3 text-[15px] text-gray-500 max-w-md mx-auto leading-relaxed">
              Our team is ready to help — whether you're buying, selling, or
              just exploring your options.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* ── Form ── */}
            <div className="lg:col-span-3 reveal">
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="contact-input w-full px-3.5 py-2.5 text-[13.5px] border border-gray-200 rounded-xl bg-white text-gray-700 placeholder-gray-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="contact-input w-full px-3.5 py-2.5 text-[13.5px] border border-gray-200 rounded-xl bg-white text-gray-700 placeholder-gray-300"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="contact-input w-full px-3.5 py-2.5 text-[13.5px] border border-gray-200 rounded-xl bg-white text-gray-700 placeholder-gray-300"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                    I'm interested in
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Buying",
                      "Selling",
                      "Renting",
                      "Investment",
                      "Management",
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className="text-[12px] font-medium px-3.5 py-1.5 rounded-full border border-gray-200 bg-white text-gray-500 hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-blue-50 transition-all duration-150"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your requirements..."
                    className="contact-input w-full px-3.5 py-2.5 text-[13.5px] border border-gray-200 rounded-xl bg-white text-gray-700 placeholder-gray-300 resize-none"
                  />
                </div>

                <button className="submit-btn w-full bg-[#2563EB] text-white text-[14px] font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2">
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>

                <p className="text-center text-[11.5px] text-gray-400 mt-3">
                  We typically respond within 1 business day.
                </p>
              </div>
            </div>

            {/* ── Info ── */}
            <div className="lg:col-span-2 reveal space-y-3">
              {infoItems.map((item) => (
                <InfoItem
                  key={item.title}
                  icon={item.icon}
                  title={item.title}
                  lines={item.lines}
                />
              ))}

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm h-40 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center mt-2">
                <div className="text-center">
                  <MapPin
                    className="w-7 h-7 text-[#2563EB] mx-auto mb-1.5"
                    strokeWidth={1.5}
                  />
                  <p className="text-[12px] font-semibold text-gray-600">
                    Beverly Hills, CA 90210
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11.5px] text-[#2563EB] font-medium mt-1 hover:underline"
                  >
                    View on Google Maps <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
