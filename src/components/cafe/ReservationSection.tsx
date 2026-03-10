import { useRef } from "react";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function ReservationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(ref);

  return (
    <section
      id="visit"
      ref={ref}
      className="relative bg-[#F5EFE6] py-24 md:py-32 map-grid-bg overflow-hidden"
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[#F5EFE6]/92 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div
          className={`mb-14 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-[#C4622D] uppercase tracking-widest mb-3"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.2em" }}
          >
            We'd love to see you
          </p>
          <h2
            className="font-cormorant font-bold text-[#2C1A0E]"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1 }}
          >
            Come Find Us
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Left — Address card */}
          <div
            className={`transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {/* Address card */}
            <div className="bg-[#EDE0CE] rounded-xl overflow-hidden border border-[#C4622D]/15 shadow-sm">
              {/* Terracotta top accent */}
              <div className="h-1.5 bg-[#C4622D]" />
              <div className="p-8">
                <p
                  className="text-[#C4622D] uppercase tracking-widest mb-4"
                  style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.2em" }}
                >
                  Our Address
                </p>
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-[#C4622D] mt-0.5 flex-shrink-0" />
                    <div>
                      <p
                        className="text-[#1E1208] font-light leading-relaxed"
                        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", lineHeight: 1.7 }}
                      >
                        Bhavani Shankar Cross Rd, opposite JaiGopal Industries,
                        Near Kabutar Khana, Dadar West, Mumbai 400028
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock size={18} className="text-[#C4622D] flex-shrink-0" />
                    <p
                      className="text-[#1E1208]"
                      style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px" }}
                    >
                      Opens <strong>11am</strong> daily
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone size={18} className="text-[#C4622D] flex-shrink-0" />
                    <a
                      href="tel:02235995662"
                      className="text-[#1E1208] hover:text-[#C4622D] transition-colors"
                      style={{ fontFamily: "'DM Mono', monospace", fontSize: "15px" }}
                    >
                      022 3599 5662
                    </a>
                  </div>
                </div>

                {/* Service tags */}
                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-[#C4622D]/10">
                  {["Dine-in", "Kerbside Pickup", "No-Contact Delivery"].map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#F5EFE6] border border-[#C4622D]/20 text-[#2C1A0E] rounded-full px-3 py-1"
                      style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Rating snippet */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex">
                {[1, 2, 3, 4].map((s) => (
                  <span key={s} className="text-[#B8922A] text-lg">★</span>
                ))}
                <span className="text-[#B8922A] text-lg">½</span>
              </div>
              <span
                className="text-[#1E1208]/60"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px" }}
              >
                4.5 · 1,051 reviews on Google
              </span>
            </div>
          </div>

          {/* Right — Reservation CTA */}
          <div
            className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div
              className="rounded-2xl p-8 md:p-10 text-center relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #2C1A0E 0%, #3D2010 60%, #4A2812 100%)",
              }}
            >
              {/* Subtle coffee ring watermark */}
              <div className="absolute top-[-40px] right-[-40px] opacity-5 pointer-events-none">
                <svg width="200" height="200" viewBox="0 0 300 300" fill="none">
                  <circle cx="150" cy="150" r="130" stroke="#EDE0CE" strokeWidth="20" />
                </svg>
              </div>

              <p
                className="text-[#C4622D] uppercase tracking-widest mb-3"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.2em" }}
              >
                Make a reservation
              </p>
              <h3
                className="font-cormorant font-bold text-[#EDE0CE] mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 3vw, 40px)", lineHeight: 1.2 }}
              >
                Book Your Table
              </h3>
              <p
                className="text-[#EDE0CE]/60 font-light mb-8 max-w-xs mx-auto leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", lineHeight: 1.7 }}
              >
                Whether it's a quiet morning or a vibrant evening — we always have a spot for you.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href="https://search.google.com/local/writereview?placeid=ChIJL0vJVd--5zsRFGQpZzP7SGA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#C4622D] text-[#EDE0CE] px-8 py-3.5 rounded-full font-medium text-sm uppercase tracking-wider hover:bg-[#A84E22] transition-all btn-press text-center"
                  style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.08em" }}
                >
                  Reserve a Table
                </a>
                <a
                  href="https://maps.google.com/maps?q=Brew+Haus+Cafe+Dadar+West+Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#EDE0CE]/30 text-[#EDE0CE] px-8 py-3.5 rounded-full font-medium text-sm uppercase tracking-wider hover:border-[#EDE0CE]/60 hover:bg-[#EDE0CE]/5 transition-all btn-press flex items-center justify-center gap-2"
                  style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.08em" }}
                >
                  <ExternalLink size={14} />
                  Find Us on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
