import { Coffee, Instagram, Facebook } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#visit" },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative overflow-hidden py-16 md:py-20"
      style={{ backgroundColor: "#2C1A0E" }}
    >
      {/* Noise texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Coffee ring watermark */}
      <div className="absolute -bottom-16 -right-16 opacity-[0.04] pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 300 300" fill="none">
          <circle cx="150" cy="150" r="130" stroke="#EDE0CE" strokeWidth="22" />
          <circle cx="150" cy="150" r="96" stroke="#EDE0CE" strokeWidth="5" strokeDasharray="5 8" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <Coffee size={22} className="text-[#C4622D]" strokeWidth={1.5} />
              <span
                className="font-cormorant font-bold text-2xl text-[#EDE0CE]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Brew Haus Café
              </span>
            </div>
            <p
              className="text-[#EDE0CE]/50 mb-6"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px" }}
            >
              ब्रू हाउस कैफे · Dadar West, Mumbai
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#EDE0CE]/25 flex items-center justify-center text-[#EDE0CE]/60 hover:border-[#C4622D] hover:text-[#C4622D] transition-all"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#EDE0CE]/25 flex items-center justify-center text-[#EDE0CE]/60 hover:border-[#C4622D] hover:text-[#C4622D] transition-all"
                aria-label="Facebook"
              >
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div>
            <p
              className="text-[#EDE0CE]/40 uppercase tracking-widest mb-4"
              style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.2em" }}
            >
              Navigate
            </p>
            <div className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-[#EDE0CE]/65 hover:text-[#EDE0CE] transition-colors"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px" }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* CTA + Hours */}
          <div>
            <p
              className="text-[#EDE0CE]/40 uppercase tracking-widest mb-4"
              style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", letterSpacing: "0.2em" }}
            >
              Visit Us
            </p>
            <p
              className="text-[#EDE0CE]/60 mb-5 font-light leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", lineHeight: 1.7 }}
            >
              Bhavani Shankar Cross Rd, Dadar West, Mumbai 400028
              <br />
              Opens 11am daily
            </p>
            <a
              href="#"
              className="inline-block bg-[#C4622D] text-[#EDE0CE] px-5 py-2.5 rounded-full text-xs font-medium uppercase tracking-wider hover:bg-[#A84E22] transition-all btn-press"
              style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.08em" }}
            >
              Order Online
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 pt-8 border-t border-[#EDE0CE]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-[#EDE0CE]/35"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", letterSpacing: "0.05em" }}
          >
            © 2025 Brew Haus Café. All rights reserved.
          </p>
          <p
            className="text-[#EDE0CE]/25"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px" }}
          >
            ₹200–400 per person · GST applicable
          </p>
        </div>
      </div>
    </footer>
  );
}
