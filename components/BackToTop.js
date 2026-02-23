"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setShow(scrollY > 350);
      setProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <>
      <style>{`
        .btt-btn {
          transition: transform 0.2s cubic-bezier(.22,.68,0,1.2),
                      box-shadow 0.2s ease;
        }
        .btt-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 28px rgba(37,99,235,0.35);
        }
        .btt-btn:active {
          transform: translateY(0px) scale(0.96);
        }
        .btt-visible {
          opacity: 1;
          transform: translateY(0px) scale(1);
          pointer-events: auto;
        }
        .btt-hidden {
          opacity: 0;
          transform: translateY(12px) scale(0.85);
          pointer-events: none;
        }
        .btt-wrap {
          transition: opacity 0.35s ease,
                      transform 0.35s cubic-bezier(.22,.68,0,1.2);
        }
        .progress-ring {
          transform: rotate(-90deg);
          transform-origin: center;
        }
        .progress-arc {
          transition: stroke-dashoffset 0.2s ease;
        }
      `}</style>

      <div
        className={`btt-wrap fixed bottom-6 right-6 z-50 ${show ? "btt-visible" : "btt-hidden"}`}
      >
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="btt-btn relative w-11 h-11 bg-[#2563EB] text-white rounded-full shadow-lg flex items-center justify-center"
        >
          {/* SVG progress ring */}
          <svg
            className="absolute inset-0 w-full h-full progress-ring"
            viewBox="0 0 44 44"
          >
            {/* Track */}
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="2.5"
            />
            {/* Progress arc */}
            <circle
              className="progress-arc"
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.7)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>

          {/* Arrow icon */}
          <ArrowUp className="w-4 h-4 relative z-10" />
        </button>
      </div>
    </>
  );
}
