import { useEffect, useRef, useState } from "react";
import { MapPin, ArrowDown } from "lucide-react";

// Coffee ring SVG watermark
const CoffeeRing = ({ opacity = 0.08, size = 300 }: { opacity?: number; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity }}>
    <circle cx="150" cy="150" r="130" stroke="#EDE0CE" strokeWidth="18" fill="none" />
    <circle cx="150" cy="150" r="100" stroke="#EDE0CE" strokeWidth="4" fill="none" strokeDasharray="4 6" />
  </svg>
);

// Brushstroke divider
const BrushDivider = () => (
  <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 left-0 right-0 w-full" style={{ height: 60 }}>
    <path
      d="M0,30 C120,55 240,10 360,30 C480,50 600,5 720,28 C840,51 960,8 1080,30 C1200,52 1320,12 1440,30 L1440,60 L0,60 Z"
      fill="#F5EFE6"
    />
  </svg>
);

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at 60% 40%, #C4622D 0%, #3D1F0A 35%, #2C1A0E 70%, #1A0F06 100%)",
      }}
    >
      {/* Noise texture layer */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='250'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='250' height='250' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
          opacity: 0.6,
        }}
      />

      {/* Coffee ring watermarks */}
      <div className="absolute top-[-60px] right-[-80px] pointer-events-none z-0">
        <CoffeeRing opacity={0.1} size={380} />
      </div>
      <div className="absolute bottom-[80px] left-[-100px] pointer-events-none z-0">
        <CoffeeRing opacity={0.08} size={320} />
      </div>
      <div className="absolute top-[30%] right-[15%] pointer-events-none z-0">
        <CoffeeRing opacity={0.06} size={200} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 text-center pt-24 pb-32">
        {/* Stamp badge */}
        <div
          className={`inline-block mb-8 rubber-stamp px-4 py-1.5 text-[#EDE0CE] transition-all duration-700 ${visible ? "fade-up" : "opacity-0"}`}
          style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", letterSpacing: "0.1em" }}
        >
          ★ 4.5 · 1,000+ GUESTS · DADAR WEST
        </div>

        {/* Main headline */}
        <h1
          className={`font-cormorant font-extrabold text-[#EDE0CE] leading-[0.95] mb-6 transition-all duration-700 ${visible ? "fade-up-d1" : "opacity-0"}`}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(48px, 8vw, 96px)",
            letterSpacing: "-0.01em",
          }}
        >
          Where Every
          <br />
          <em className="text-[#C4622D] not-italic">Cup</em> Has
          <br />a Story
        </h1>

        {/* Subtext */}
        <p
          className={`font-dm-sans text-[#EDE0CE]/75 font-light max-w-xl mx-auto mb-10 transition-all duration-700 ${visible ? "fade-up-d2" : "opacity-0"}`}
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(15px, 2vw, 18px)", lineHeight: 1.7 }}
        >
          Dadar's favourite neighbourhood café — tucked behind the bustle,
          brewed with intention.
        </p>

        {/* CTA Buttons */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 ${visible ? "fade-up-d3" : "opacity-0"}`}>
          <button
            onClick={() => scrollTo("#visit")}
            className="bg-[#C4622D] text-[#EDE0CE] px-8 py-3.5 rounded-full font-medium text-sm uppercase tracking-wider hover:bg-[#A84E22] transition-all btn-press shadow-lg"
            style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.08em" }}
          >
            Reserve a Table
          </button>
          <button
            onClick={() => scrollTo("#menu")}
            className="border border-[#EDE0CE]/60 text-[#EDE0CE] px-8 py-3.5 rounded-full font-medium text-sm uppercase tracking-wider hover:border-[#EDE0CE] hover:bg-[#EDE0CE]/10 transition-all btn-press"
            style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.08em" }}
          >
            View Menu
          </button>
        </div>

        {/* Scroll hint */}
        <div className={`mt-16 flex flex-col items-center gap-2 text-[#EDE0CE]/40 transition-all duration-700 ${visible ? "fade-up-d4" : "opacity-0"}`}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.15em" }}>SCROLL</span>
          <ArrowDown size={14} className="animate-bounce" />
        </div>
      </div>

      {/* Brushstroke divider */}
      <BrushDivider />
    </section>
  );
}
