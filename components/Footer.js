"use client";

import {
  Home,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  ArrowRight,
} from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#properties", label: "Properties" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const services = [
  "Buying Assistance",
  "Selling Property",
  "Rental Services",
  "Property Management",
  "Investment Advice",
];

const socials = [
  { Icon: Facebook, href: "#" },
  { Icon: Twitter, href: "#" },
  { Icon: Instagram, href: "#" },
];

export default function Footer() {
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
        .footer-link {
          transition: color 0.2s ease, transform 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .footer-link:hover {
          color: white;
          transform: translateX(3px);
        }
        .footer-link .link-arrow {
          opacity: 0;
          transform: translateX(-4px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .footer-link:hover .link-arrow {
          opacity: 1;
          transform: translateX(0);
        }

        .social-btn {
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .social-btn:hover {
          background: #2563EB;
          transform: translateY(-2px);
        }
        .social-btn:hover svg {
          color: white;
        }

        .footer-contact-item {
          transition: color 0.2s ease;
        }
        .footer-contact-item:hover {
          color: #93C5FD;
        }

        .dev-link {
          transition: color 0.2s ease;
        }
        .dev-link:hover {
          color: #93C5FD;
        }
      `}</style>

      <footer className="relative bg-gray-900 pt-16 pb-7 overflow-hidden">
        {/* Subtle blue glow accents */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-blue-900 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-900 rounded-full translate-y-1/2 translate-x-1/3 blur-3xl opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Top divider accent */}
          <div className="flex items-center gap-4 mb-12">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
            <div className="w-2 h-2 rounded-full bg-[#2563EB] opacity-60" />
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* ── Brand ── */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-[#2563EB] rounded-xl flex items-center justify-center shadow-md shadow-blue-900">
                  <Home className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-extrabold text-[15px]">
                  Prime<span className="text-blue-400">Estates</span>
                </span>
              </div>
              <p className="text-[12.5px] text-gray-500 leading-relaxed mb-5 max-w-[200px]">
                Your trusted real estate partner since 2009. Helping families
                find homes they love.
              </p>

              {/* Social icons */}
              <div className="flex gap-2">
                {socials.map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="social-btn w-8 h-8 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center"
                  >
                    <Icon className="w-3.5 h-3.5 text-gray-400" />
                  </a>
                ))}
              </div>

              {/* Rating badge */}
              <div className="inline-flex items-center gap-1.5 bg-gray-800 border border-gray-700 rounded-full px-3 py-1.5 mt-4">
                <span className="text-amber-400 text-[12px]">★★★★★</span>
                <span className="text-[11px] text-gray-400">
                  4.9 · 1,800+ reviews
                </span>
              </div>
            </div>

            {/* ── Quick Links ── */}
            <div>
              <h4 className="text-white text-[11px] font-bold uppercase tracking-widest mb-5">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleSmoothScroll(e, link.href)}
                      className="footer-link text-[12.5px] text-gray-500"
                    >
                      {link.label}
                      <ArrowRight className="link-arrow w-3 h-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Services ── */}
            <div>
              <h4 className="text-white text-[11px] font-bold uppercase tracking-widest mb-5">
                Services
              </h4>
              <ul className="space-y-2.5">
                {services.map((service, index) => (
                  <li key={index}>
                    <a
                      href="#services"
                      onClick={(e) => handleSmoothScroll(e, "#services")}
                      className="footer-link text-[12.5px] text-gray-500"
                    >
                      {service}
                      <ArrowRight className="link-arrow w-3 h-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Contact ── */}
            <div>
              <h4 className="text-white text-[11px] font-bold uppercase tracking-widest mb-5">
                Contact
              </h4>
              <ul className="space-y-3.5">
                <li className="footer-contact-item flex items-start gap-2.5 text-[12.5px] text-gray-500 cursor-default">
                  <div className="w-5 h-5 rounded-lg bg-gray-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#2563EB]" />
                  </div>
                  Beverly Hills, CA 90210
                </li>
                <li className="footer-contact-item flex items-center gap-2.5 text-[12.5px] text-gray-500 cursor-default">
                  <div className="w-5 h-5 rounded-lg bg-gray-800 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-3 h-3 text-[#2563EB]" />
                  </div>
                  +1 (800) 555-PRIME
                </li>
                <li className="footer-contact-item flex items-center gap-2.5 text-[12.5px] text-gray-500 cursor-default">
                  <div className="w-5 h-5 rounded-lg bg-gray-800 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-3 h-3 text-[#2563EB]" />
                  </div>
                  hello@primeestates.com
                </li>
              </ul>

              {/* CTA mini */}
              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "#contact")}
                className="inline-flex items-center gap-1.5 mt-5 text-[12px] font-semibold text-[#2563EB] hover:text-blue-400 transition-colors"
              >
                Get in touch <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* ── Bottom bar ── */}
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[11.5px] text-gray-600">
              © 2025 Prime Estates. All rights reserved.
            </p>

            {/* Developer credit */}
            <p className="text-[11.5px] text-gray-600">
              Developed by{" "}
              <a
                href="https://lanka-web-solutions.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="dev-link text-blue-400 font-semibold hover:underline"
              >
                Lanka Web Solutions
              </a>
            </p>

            <div className="flex gap-5">
              <a
                href="#"
                className="text-[11.5px] text-gray-600 hover:text-gray-400 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-[11.5px] text-gray-600 hover:text-gray-400 transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
