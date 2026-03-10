import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const features = [
  {
    emoji: "☕",
    title: "Craft Coffee",
    description: "Sourced, roasted, and brewed with intention. Every cup is a conversation.",
    icon: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="52" height="52">
        <path d="M10 18h30v24a8 8 0 01-8 8H18a8 8 0 01-8-8V18z" stroke="#2C1A0E" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M40 22h4a6 6 0 010 12h-4" stroke="#2C1A0E" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M18 10c0 0 2-3 2-5M25 8c0 0 2-3 2-5M32 10c0 0 2-3 2-5" stroke="#C4622D" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    emoji: "🌿",
    title: "Green Interiors",
    description: "Nature finds its way into every corner. Plants, light, and good energy.",
    icon: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="52" height="52">
        <path d="M30 48V28" stroke="#2C1A0E" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M30 36c0 0-10-6-12-18 8 2 14 8 12 18z" fill="#7A8C6E" fillOpacity="0.3" stroke="#2C1A0E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30 30c0 0 8-8 16-8-2 10-10 14-16 8z" fill="#7A8C6E" fillOpacity="0.3" stroke="#2C1A0E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <ellipse cx="30" cy="48" rx="10" ry="3" fill="#2C1A0E" fillOpacity="0.12"/>
      </svg>
    ),
  },
  {
    emoji: "📍",
    title: "Heart of Dadar",
    description: "Easy to reach, impossible to leave. Right in the pulse of Dadar West.",
    icon: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="52" height="52">
        <path d="M30 8C20.6 8 13 15.6 13 25c0 12 17 29 17 29s17-17 17-29c0-9.4-7.6-17-17-17z" stroke="#2C1A0E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="30" cy="25" r="5" fill="#C4622D" fillOpacity="0.4" stroke="#2C1A0E" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(ref);

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 dot-grid-bg overflow-hidden"
      style={{ backgroundColor: "#E8EEE2" }}
    >
      {/* Background tint */}
      <div className="absolute inset-0 bg-[#7A8C6E]/10 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#3D5C32] uppercase tracking-widest mb-3"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.2em" }}
          >
            Why We're Different
          </p>
          <h2
            className="font-cormorant font-bold text-[#2C1A0E]"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.1 }}
          >
            Reasons to Visit
          </h2>
        </div>

        {/* Feature blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {features.map((feature, idx) => (
            <div
              key={feature.title}
              className={`bg-[#F5EFE6]/80 backdrop-blur-sm rounded-2xl p-8 text-center border border-[#7A8C6E]/20 hover:border-[#7A8C6E]/50 hover:shadow-lg transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Icon */}
              <div className="flex items-center justify-center mb-5">
                {feature.icon}
              </div>

              <h3
                className="font-playfair font-semibold text-[#2C1A0E] mb-3"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px" }}
              >
                {feature.title}
              </h3>
              <p
                className="text-[#1E1208]/65 font-light leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", lineHeight: 1.7 }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
