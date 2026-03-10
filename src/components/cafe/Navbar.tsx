import { useState, useEffect } from "react";
import { Menu, X, Coffee } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? "bg-[#F5EFE6] border-b border-[#C4622D]/20 shadow-md"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 group"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <div className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${scrolled ? 'text-[#C4622D]' : 'text-[#EDE0CE]'}`}>
              <Coffee size={22} strokeWidth={1.5} />
            </div>
            <span
              className={`font-cormorant font-bold text-xl md:text-2xl tracking-wide transition-colors ${
                scrolled ? "text-[#2C1A0E]" : "text-[#EDE0CE]"
              }`}
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Brew Haus Café
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`font-dm-sans text-xs font-medium uppercase tracking-widest transition-colors hover:text-[#C4622D] ${
                  scrolled ? "text-[#2C1A0E]" : "text-[#EDE0CE]"
                }`}
                style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.1em" }}
              >
                {link.label}
              </button>
            ))}
            <a
              href="#"
              className="bg-[#C4622D] text-[#EDE0CE] px-5 py-2 rounded-full text-xs font-medium uppercase tracking-wider hover:bg-[#A84E22] transition-all btn-press"
              style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.08em" }}
            >
              Order Online
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`md:hidden transition-colors ${scrolled ? "text-[#2C1A0E]" : "text-[#EDE0CE]"}`}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-500 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#2C1A0E]/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        {/* Drawer Panel */}
        <div
          className={`absolute right-0 top-0 bottom-0 w-4/5 max-w-xs bg-[#F5EFE6] flex flex-col p-8 transition-transform duration-500 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mb-10">
            <span
              className="font-cormorant font-bold text-xl text-[#2C1A0E]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Brew Haus Café
            </span>
            <button onClick={() => setMobileOpen(false)} className="text-[#2C1A0E]">
              <X size={22} />
            </button>
          </div>
          <div className="flex flex-col gap-6">
            {navLinks.map((link, i) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`text-left font-cormorant font-semibold text-3xl text-[#2C1A0E] hover:text-[#C4622D] transition-all ${
                  mobileOpen
                    ? `opacity-100 translate-x-0 transition-all`
                    : "opacity-0 -translate-x-4"
                }`}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  transitionDelay: `${i * 80 + 150}ms`,
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="mt-auto">
            <a
              href="#"
              className="block bg-[#C4622D] text-[#EDE0CE] px-6 py-3 rounded-full text-sm font-medium uppercase tracking-wider text-center hover:bg-[#A84E22] transition-all btn-press"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Order Online
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
