import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

// Coffee ring SVG
const CoffeeRingBg = () => (
  <svg
    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
    width="700"
    height="700"
    viewBox="0 0 300 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ opacity: 0.05 }}
  >
    <circle cx="150" cy="150" r="130" stroke="#C4622D" strokeWidth="22" fill="none" />
    <circle cx="150" cy="150" r="96" stroke="#C4622D" strokeWidth="5" fill="none" strokeDasharray="5 8" />
    <circle cx="150" cy="150" r="62" stroke="#C4622D" strokeWidth="2" fill="none" />
  </svg>
);

const galleryItems = [
  {
    src: "/images/interior.jpg",
    caption: "Sunlit Corners",
    span: "row-span-2",
    overlay: "bg-[#C4622D]",
  },
  {
    src: "/images/cappuccino.jpg",
    caption: "Morning Rituals",
    span: "",
    overlay: "bg-[#7A8C6E]",
  },
  {
    src: "/images/waffles.jpg",
    caption: "Golden Hour Plates",
    span: "",
    overlay: "bg-[#C4622D]",
  },
  {
    src: "/images/bruschetta.jpg",
    caption: "Brick & Bloom",
    span: "row-span-2",
    overlay: "bg-[#7A8C6E]",
  },
  {
    src: "/images/pasta.jpg",
    caption: "The Brew Bar",
    span: "",
    overlay: "bg-[#C4622D]",
  },
];

export default function GallerySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(ref);

  return (
    <section id="gallery" ref={ref} className="bg-[#EDE0CE] py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div
          className={`mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C4622D] uppercase tracking-widest mb-2"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.2em" }}
          >
            Step Inside
          </p>
          <h2
            className="font-cormorant font-bold text-[#2C1A0E]"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1 }}
          >
            The Haus Feeling
          </h2>
        </div>

        {/* Gallery Grid */}
        <div className="relative">
          <CoffeeRingBg />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 auto-rows-[200px] md:auto-rows-[220px]">
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                className={`gallery-img-wrapper rounded-xl overflow-hidden cursor-pointer ${item.span} transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Overlay */}
                <div
                  className={`gallery-overlay ${item.overlay}`}
                  style={{ opacity: 0.28 }}
                />
                {/* Caption */}
                <div className="gallery-caption bg-gradient-to-t from-[#2C1A0E]/90 to-transparent px-4 py-4">
                  <span
                    className="text-[#EDE0CE] font-playfair italic"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px" }}
                  >
                    {item.caption}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
