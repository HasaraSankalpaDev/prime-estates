"use client";

import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  Phone,
  Heart,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const properties = [
  {
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    ],
    price: "$1,250,000",
    type: "For Sale",
    title: "Modern Luxury Villa",
    location: "Beverly Hills, California",
    beds: 5,
    baths: 4,
    sqft: "4,200",
    tag: "Featured",
    tagColor: "bg-[#2563EB] text-white",
    description:
      "A stunning modern villa set in the heart of Beverly Hills. Featuring floor-to-ceiling windows, an infinity pool, home theatre, and a chef's kitchen with premium appliances. Smart home technology throughout.",
    features: [
      "Infinity Pool",
      "Home Theatre",
      "Smart Home",
      "4-Car Garage",
      "Wine Cellar",
      "Chef's Kitchen",
    ],
    yearBuilt: 2021,
    garage: 4,
    lotSize: "0.8 acres",
  },
  {
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    ],
    price: "$425,000",
    type: "For Rent",
    title: "Downtown Penthouse",
    location: "Manhattan, New York",
    beds: 3,
    baths: 2,
    sqft: "2,800",
    tag: "Hot Deal",
    tagColor: "bg-rose-500 text-white",
    description:
      "Breathtaking panoramic views of the Manhattan skyline from this luxurious penthouse. Features a wraparound terrace, open-plan living, and access to concierge services, gym, and rooftop lounge.",
    features: [
      "Rooftop Terrace",
      "Concierge",
      "City Views",
      "Gym Access",
      "Doorman",
      "Valet Parking",
    ],
    yearBuilt: 2018,
    garage: 1,
    lotSize: "N/A",
  },
  {
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    price: "$895,000",
    type: "For Sale",
    title: "Seaside Family Home",
    location: "Miami Beach, Florida",
    beds: 4,
    baths: 3,
    sqft: "3,500",
    tag: "New",
    tagColor: "bg-emerald-500 text-white",
    description:
      "A gorgeous beachfront family home steps from the ocean. Featuring a private pool, tropical garden, open-plan kitchen and living area, and a master suite with direct ocean views.",
    features: [
      "Ocean Views",
      "Private Pool",
      "Beach Access",
      "Tropical Garden",
      "BBQ Area",
      "Solar Panels",
    ],
    yearBuilt: 2020,
    garage: 2,
    lotSize: "0.4 acres",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    ],
    price: "$2,100,000",
    type: "For Sale",
    title: "Hilltop Estate",
    location: "Malibu, California",
    beds: 6,
    baths: 5,
    sqft: "6,800",
    tag: "Exclusive",
    tagColor: "bg-purple-600 text-white",
    description:
      "Perched high above the Pacific, this extraordinary estate offers unrivalled privacy and panoramic ocean views. Private tennis court, guest house, resort-style pool and spa.",
    features: [
      "Tennis Court",
      "Guest House",
      "Ocean Views",
      "Spa & Pool",
      "Home Office",
      "Private Road",
    ],
    yearBuilt: 2019,
    garage: 5,
    lotSize: "2.1 acres",
  },
  {
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
    ],
    price: "$630,000",
    type: "For Sale",
    title: "Suburban Family Haven",
    location: "Austin, Texas",
    beds: 4,
    baths: 3,
    sqft: "3,100",
    tag: "Popular",
    tagColor: "bg-amber-500 text-white",
    description:
      "Spacious and welcoming family home in one of Austin's most sought-after neighborhoods. Open kitchen, large backyard with play area, and top-rated schools within walking distance.",
    features: [
      "Large Backyard",
      "Open Kitchen",
      "Top Schools",
      "Quiet Street",
      "Sunroom",
      "Storage",
    ],
    yearBuilt: 2016,
    garage: 2,
    lotSize: "0.3 acres",
  },
  {
    image:
      "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&q=80",
      "https://images.unsplash.com/photo-1449844908441-8829872d2914?w=800&q=80",
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?w=800&q=80",
    ],
    price: "$320,000",
    type: "For Rent",
    title: "Urban Loft Studio",
    location: "Chicago, Illinois",
    beds: 1,
    baths: 1,
    sqft: "1,100",
    tag: "New",
    tagColor: "bg-emerald-500 text-white",
    description:
      "A sophisticated loft in Chicago's vibrant arts district. Exposed brick walls, polished concrete floors, industrial steel windows and a gourmet kitchen make this the perfect urban retreat.",
    features: [
      "Exposed Brick",
      "City Views",
      "Rooftop Access",
      "Pet Friendly",
      "Bike Storage",
      "Co-working",
    ],
    yearBuilt: 2015,
    garage: 0,
    lotSize: "N/A",
  },
];

export default function Properties() {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [modalImg, setModalImg] = useState(0);
  const [liked, setLiked] = useState({});
  // Responsive visible count
  const [visible, setVisible] = useState(3);
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisible(1);
      else if (window.innerWidth < 1024) setVisible(2);
      else setVisible(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("is-visible"),
        ),
      { threshold: 0.1 },
    );
    sectionRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when modal open
  useEffect(() => {
    if (selected !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  useEffect(() => {
    setCurrent((c) => Math.min(c, Math.max(0, properties.length - visible)));
  }, [visible]);

  const maxIndex = Math.max(0, properties.length - visible);
  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(maxIndex, c + 1));

  const openModal = (index) => {
    setSelected(index);
    setModalImg(0);
  };
  const closeModal = () => setSelected(null);

  const toggleLike = (e, index) => {
    e.stopPropagation();
    setLiked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    closeModal();
    setTimeout(() => {
      const element = document.querySelector(targetId);
      if (element)
        window.scrollTo({
          top: element.getBoundingClientRect().top + window.scrollY - 64,
          behavior: "smooth",
        });
    }, 200);
  };

  const prop = selected !== null ? properties[selected] : null;

  return (
    <>
      <style>{`
        .reveal {
          opacity: 0; transform: translateY(24px);
          transition: opacity 0.6s cubic-bezier(.22,.68,0,1.2), transform 0.6s cubic-bezier(.22,.68,0,1.2);
        }
        .reveal.is-visible { opacity: 1; transform: none; }

        .dot-pattern {
          background-image: radial-gradient(circle, #2563EB22 1px, transparent 1px);
          background-size: 22px 22px;
        }

        /* Slider track */
        .slider-track {
          transition: transform 0.45s cubic-bezier(.22,.68,0,1.2);
        }

        /* Card */
        .prop-card {
          transition: transform 0.3s cubic-bezier(.22,.68,0,1.2), box-shadow 0.3s ease;
          cursor: pointer;
        }
        .prop-card:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(37,99,235,0.13); }
        .prop-card .prop-img { transition: transform 0.5s ease; }
        .prop-card:hover .prop-img { transform: scale(1.05); }

        /* View button */
        .view-btn { position: relative; overflow: hidden; }
        .view-btn::after {
          content: ''; position: absolute; inset: 0;
          background: #2563EB; transform: translateY(100%);
          transition: transform 0.25s ease; z-index: 0;
        }
        .view-btn:hover::after { transform: translateY(0); }
        .view-btn span { position: relative; z-index: 1; }
        .view-btn:hover span { color: white; }

        /* Nav buttons */
        .nav-btn {
          transition: background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }
        .nav-btn:hover { transform: scale(1.08); box-shadow: 0 6px 20px rgba(37,99,235,0.25); }
        .nav-btn:disabled { opacity: 0.35; cursor: default; transform: none; box-shadow: none; }

        /* Dot indicators */
        .dot { transition: width 0.3s ease, background 0.3s ease; }

        /* Like button */
        .like-btn { transition: transform 0.2s cubic-bezier(.22,.68,0,1.2); }
        .like-btn:hover { transform: scale(1.2); }
        .like-btn:active { transform: scale(0.9); }

        /* Modal */
        .modal-backdrop {
          animation: fadeIn 0.25s ease;
        }
        .modal-panel {
          animation: slideUp 0.3s cubic-bezier(.22,.68,0,1.2);
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(32px) scale(0.97); } to { opacity: 1; transform: none; } }

        /* Modal thumb */
        .modal-thumb {
          transition: opacity 0.2s ease, ring 0.2s ease;
          cursor: pointer;
        }
        .modal-thumb:hover { opacity: 0.85; }

        /* Feature pill */
        .feat-pill { transition: background 0.2s ease, color 0.2s ease; }
        .feat-pill:hover { background: #2563EB; color: white; }

        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .float-pill { animation: float 4s ease-in-out infinite; }
      `}</style>

      <section
        id="properties"
        ref={sectionRef}
        className="relative py-24 bg-gray-50 overflow-hidden"
      >
        {/* Background */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-50 rounded-full -translate-y-1/2 -translate-x-1/3 blur-3xl opacity-50 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-50 rounded-full translate-y-1/2 translate-x-1/3 blur-3xl opacity-40 pointer-events-none" />
        <div className="dot-pattern absolute top-12 right-12 w-32 h-32 opacity-50 rounded-xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-14 reveal">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                <span className="text-[12px] font-semibold text-[#2563EB] uppercase tracking-widest">
                  Featured Listings
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Handpicked{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#2563EB]">
                    Properties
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
                For You
              </h2>
              <p className="mt-3 text-[15px] text-gray-500 max-w-md leading-relaxed">
                Curated from thousands of verified listings — click any property
                to explore in detail.
              </p>
            </div>

            {/* Nav controls */}
            <div className="flex items-center gap-3 mt-4 sm:mt-0">
              <button
                onClick={prev}
                disabled={current === 0}
                className="nav-btn w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-600 shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                disabled={current >= maxIndex}
                className="nav-btn w-10 h-10 rounded-xl bg-[#2563EB] border border-[#2563EB] flex items-center justify-center text-white shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Slider */}
          <div className="reveal overflow-hidden" ref={sliderRef}>
            <div
              className="slider-track flex gap-6"
              style={{
                transform: `translateX(calc(-${current} * (100% / ${visible} + ${24 / visible}px)))`,
              }}
            >
              {properties.map((property, index) => (
                <div
                  key={index}
                  onClick={() => openModal(index)}
                  className="prop-card flex-shrink-0 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
                  style={{
                    width: `calc((100% - ${(visible - 1) * 24}px) / ${visible})`,
                  }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-52">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="prop-img w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />

                    <span
                      className={`absolute top-3 left-3 ${property.tagColor} text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm`}
                    >
                      {property.tag}
                    </span>
                    <span className="absolute top-3 right-10 bg-white/90 backdrop-blur-sm text-gray-600 text-[11px] font-semibold px-2.5 py-1 rounded-full">
                      {property.type}
                    </span>

                    {/* Like */}
                    <button
                      onClick={(e) => toggleLike(e, index)}
                      className="like-btn absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-sm"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-colors ${liked[index] ? "text-rose-500 fill-rose-500" : "text-gray-400"}`}
                      />
                    </button>

                    <div className="absolute bottom-3 left-3">
                      <span className="text-white font-extrabold text-lg drop-shadow-md">
                        {property.price}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <h3 className="font-bold text-gray-900 text-[15px] mb-1">
                      {property.title}
                    </h3>
                    <p className="flex items-center gap-1.5 text-[12px] text-gray-400 mb-4">
                      <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                      {property.location}
                    </p>
                    <div className="flex items-center gap-1 text-[12px] text-gray-500 border-t border-gray-100 pt-4 mb-5">
                      <span className="flex items-center gap-1 flex-1 justify-center">
                        <Bed className="w-3.5 h-3.5 text-[#2563EB]" />
                        {property.beds} Beds
                      </span>
                      <div className="w-px h-4 bg-gray-200" />
                      <span className="flex items-center gap-1 flex-1 justify-center">
                        <Bath className="w-3.5 h-3.5 text-[#2563EB]" />
                        {property.baths} Baths
                      </span>
                      <div className="w-px h-4 bg-gray-200" />
                      <span className="flex items-center gap-1 flex-1 justify-center">
                        <Maximize2 className="w-3.5 h-3.5 text-[#2563EB]" />
                        {property.sqft} ft²
                      </span>
                    </div>
                    <div className="view-btn block text-center text-[13.5px] font-semibold text-[#2563EB] border border-[#2563EB] py-2.5 rounded-xl">
                      <span>View Details</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-1.5 mt-7">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`dot h-2 rounded-full ${i === current ? "w-7 bg-[#2563EB]" : "w-2 bg-gray-300"}`}
              />
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="reveal mt-14 bg-[#2563EB] rounded-2xl px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-blue-200">
            <div>
              <p className="text-white font-bold text-lg leading-tight">
                Can't find what you're looking for?
              </p>
              <p className="text-blue-200 text-sm mt-0.5">
                Our agents will match you with your perfect home.
              </p>
            </div>
            <a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, "#contact")}
              className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-[#2563EB] font-semibold text-sm px-5 py-3 rounded-xl hover:bg-blue-50 transition-colors shadow-sm"
            >
              Talk to an Agent <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── Modal ── */}
      {selected !== null && prop && (
        <div
          className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            background: "rgba(0,0,0,0.65)",
            backdropFilter: "blur(4px)",
          }}
          onClick={closeModal}
        >
          <div
            className="modal-panel bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image gallery */}
            <div className="relative overflow-hidden rounded-t-3xl h-72 md:h-96">
              <img
                src={prop.images[modalImg]}
                alt={prop.title}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

              {/* Close */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-md hover:bg-white transition-colors"
              >
                <X className="w-4 h-4 text-gray-700" />
              </button>

              {/* Like */}
              <button
                onClick={(e) => toggleLike(e, selected)}
                className="like-btn absolute top-4 right-16 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-md"
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${liked[selected] ? "text-rose-500 fill-rose-500" : "text-gray-400"}`}
                />
              </button>

              {/* Tag + type */}
              <span
                className={`absolute top-4 left-4 ${prop.tagColor} text-[11px] font-bold px-3 py-1 rounded-full shadow`}
              >
                {prop.tag}
              </span>
              <span className="absolute top-14 left-4 bg-white/90 backdrop-blur-sm text-gray-600 text-[11px] font-semibold px-3 py-1 rounded-full">
                {prop.type}
              </span>

              {/* Price */}
              <div className="absolute bottom-4 left-5">
                <p className="text-white font-extrabold text-3xl drop-shadow-lg">
                  {prop.price}
                </p>
                <p className="text-white/80 text-[13px] mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {prop.location}
                </p>
              </div>

              {/* Thumbnail nav */}
              <div className="absolute bottom-4 right-4 flex gap-2">
                {prop.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setModalImg(i)}
                    className={`modal-thumb w-14 h-10 rounded-lg overflow-hidden border-2 ${modalImg === i ? "border-white" : "border-transparent"}`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Details body */}
            <div className="p-7 md:p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-gray-900">
                    {prop.title}
                  </h2>
                  <p className="text-[14px] text-gray-400 mt-1 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#2563EB]" />
                    {prop.location}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 h-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[12px] font-semibold text-[#2563EB]">
                    Available Now
                  </span>
                </div>
              </div>

              {/* Stats bar */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
                {[
                  { label: "Bedrooms", value: prop.beds },
                  { label: "Bathrooms", value: prop.baths },
                  { label: "Area", value: `${prop.sqft} ft²` },
                  { label: "Year Built", value: prop.yearBuilt },
                  { label: "Lot Size", value: prop.lotSize },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-gray-50 border border-gray-100 rounded-2xl p-3 text-center"
                  >
                    <p className="text-[15px] font-extrabold text-gray-900">
                      {s.value}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <p className="text-[14px] text-gray-500 leading-relaxed mb-6">
                {prop.description}
              </p>

              {/* Features */}
              <div className="mb-7">
                <h4 className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                  Property Features
                </h4>
                <div className="flex flex-wrap gap-2">
                  {prop.features.map((f) => (
                    <span
                      key={f}
                      className="feat-pill flex items-center gap-1.5 text-[12.5px] font-medium text-[#2563EB] bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full"
                    >
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
                <a
                  href="#contact"
                  onClick={(e) => handleSmoothScroll(e, "#contact")}
                  className="flex-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-[14px] py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm hover:shadow-md"
                >
                  <Phone className="w-4 h-4" /> Schedule a Viewing
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleSmoothScroll(e, "#contact")}
                  className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-[14px] py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors border border-gray-200"
                >
                  Make an Enquiry <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
