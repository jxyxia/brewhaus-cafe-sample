import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(ref);

  return (
    <section id="about" ref={ref} className="relative bg-[#EDE0CE] py-24 md:py-32 overflow-hidden">
      {/* Torn paper top */}
      <div
        className="absolute top-0 left-0 right-0 h-8 pointer-events-none"
        style={{
          background: "#F5EFE6",
          clipPath:
            "polygon(0% 0%, 1% 60%, 2% 15%, 3% 80%, 4% 20%, 5% 90%, 6% 30%, 7% 75%, 8% 10%, 9% 65%, 10% 25%, 11% 85%, 12% 40%, 13% 90%, 14% 5%, 15% 70%, 16% 25%, 17% 88%, 18% 45%, 19% 80%, 20% 15%, 21% 60%, 22% 30%, 23% 95%, 24% 5%, 25% 65%, 26% 25%, 27% 90%, 28% 40%, 29% 80%, 30% 10%, 31% 65%, 32% 35%, 33% 92%, 34% 20%, 35% 75%, 36% 45%, 37% 88%, 38% 15%, 39% 60%, 40% 30%, 41% 85%, 42% 5%, 43% 70%, 44% 25%, 45% 80%, 46% 40%, 47% 95%, 48% 20%, 49% 65%, 50% 30%, 51% 85%, 52% 10%, 53% 55%, 54% 25%, 55% 80%, 56% 40%, 57% 90%, 58% 15%, 59% 60%, 60% 30%, 61% 85%, 62% 5%, 63% 70%, 64% 35%, 65% 88%, 66% 20%, 67% 75%, 68% 45%, 69% 85%, 70% 15%, 71% 60%, 72% 30%, 73% 85%, 74% 10%, 75% 65%, 76% 35%, 77% 90%, 78% 20%, 79% 70%, 80% 30%, 81% 85%, 82% 5%, 83% 65%, 84% 25%, 85% 80%, 86% 40%, 87% 90%, 88% 10%, 89% 60%, 90% 30%, 91% 85%, 92% 5%, 93% 70%, 94% 35%, 95% 88%, 96% 20%, 97% 75%, 98% 45%, 99% 80%, 100% 0%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div
          className={`grid md:grid-cols-2 gap-12 md:gap-20 items-start transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Left — Pull quote */}
          <div className="relative">
            <span
              className="absolute -top-6 -left-2 text-[#C4622D]/15 select-none pointer-events-none"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "120px", lineHeight: 1 }}
            >
              "
            </span>
            <blockquote
              className="relative z-10 font-cormorant italic text-[#2C1A0E] leading-snug"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(28px, 3.5vw, 42px)",
                lineHeight: 1.3,
              }}
            >
              A place where the city finally slows down — one cup at a time.
            </blockquote>
            <div className="mt-6 h-0.5 w-16 bg-[#C4622D]" />
          </div>

          {/* Right — Body copy */}
          <div>
            <p
              className="text-[#1E1208] font-light mb-8 leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", lineHeight: 1.8 }}
            >
              Tucked behind the bustle of Dadar, Brew Haus Café is where the city slows down — one cup at a time. Since opening our doors in Dadar West, we've become a second home for students, creatives, and anyone who believes a good cup of coffee deserves a great setting.
            </p>

            {/* Inline badges */}
            <div className="flex flex-wrap gap-3 mb-6">
              {[
                { icon: "📍", text: "Dadar West, Mumbai" },
                { icon: "🕐", text: "Opens 11am Daily" },
                { icon: "⭐", text: "4.5 Rated · 1,051 guests" },
              ].map((badge) => (
                <span
                  key={badge.text}
                  className="flex items-center gap-1.5 bg-[#F5EFE6] border border-[#C4622D]/20 rounded-full px-3 py-1.5 text-[#2C1A0E]"
                  style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.04em" }}
                >
                  <span>{badge.icon}</span>
                  <span>{badge.text}</span>
                </span>
              ))}
            </div>

            {/* Service tags */}
            <div className="flex flex-wrap gap-2">
              {["Dine-in", "Kerbside Pickup", "No-Contact Delivery"].map((tag) => (
                <span
                  key={tag}
                  className="bg-[#7A8C6E]/15 text-[#3D5C32] border border-[#7A8C6E]/30 rounded-full px-3.5 py-1"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 500 }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Torn paper bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none"
        style={{
          background: "#F5EFE6",
          clipPath:
            "polygon(0% 100%, 1% 40%, 2% 85%, 3% 20%, 4% 80%, 5% 10%, 6% 70%, 7% 25%, 8% 90%, 9% 35%, 10% 75%, 11% 15%, 12% 60%, 13% 10%, 14% 95%, 15% 30%, 16% 75%, 17% 12%, 18% 55%, 19% 20%, 20% 85%, 21% 40%, 22% 70%, 23% 5%, 24% 95%, 25% 35%, 26% 75%, 27% 10%, 28% 60%, 29% 20%, 30% 90%, 31% 35%, 32% 65%, 33% 8%, 34% 80%, 35% 25%, 36% 55%, 37% 12%, 38% 85%, 39% 40%, 40% 70%, 41% 15%, 42% 95%, 43% 30%, 44% 75%, 45% 20%, 46% 60%, 47% 5%, 48% 80%, 49% 35%, 50% 70%, 51% 15%, 52% 90%, 53% 45%, 54% 75%, 55% 20%, 56% 60%, 57% 10%, 58% 85%, 59% 40%, 60% 70%, 61% 15%, 62% 95%, 63% 30%, 64% 65%, 65% 12%, 66% 80%, 67% 25%, 68% 55%, 69% 15%, 70% 85%, 71% 40%, 72% 70%, 73% 15%, 74% 90%, 75% 35%, 76% 65%, 77% 10%, 78% 80%, 79% 30%, 80% 70%, 81% 15%, 82% 95%, 83% 35%, 84% 75%, 85% 20%, 86% 60%, 87% 10%, 88% 90%, 89% 40%, 90% 70%, 91% 15%, 92% 95%, 93% 30%, 94% 65%, 95% 12%, 96% 80%, 97% 25%, 98% 55%, 99% 20%, 100% 100%)",
        }}
      />
    </section>
  );
}
