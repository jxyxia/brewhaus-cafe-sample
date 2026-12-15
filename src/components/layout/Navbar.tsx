import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label="Brew Haus Café, back to top">
      <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-mural shadow-[2px_2px_0_#17130F] transition-transform group-hover:-rotate-12">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <path d="M4 9h12v5a6 6 0 0 1-12 0z" fill="#17130F" />
          <path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H15" stroke="#17130F" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 3.5c0 1.3-1 1.3-1 2.6M11.5 3.5c0 1.3-1 1.3-1 2.6" stroke="#17130F" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
      <span className="font-display text-xl font-extrabold tracking-[-0.03em]">Brew Haus</span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "border-b-2 border-ink bg-chalk/90 py-2.5 backdrop-blur-md" : "border-b-2 border-transparent py-4"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 text-ink sm:px-8">
          <Logo />
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors hover:bg-mural"
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a
              href={SITE.phoneHref}
              className="ink-btn hidden items-center gap-2 rounded-full bg-pendant px-4 py-2 font-display text-sm font-bold text-ink sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              Call to book
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="ink-btn grid h-10 w-10 place-items-center rounded-full bg-white md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="halftone fixed inset-0 z-[60] flex flex-col bg-mural px-5 pb-10 pt-4 text-ink md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="ink-btn grid h-10 w-10 place-items-center rounded-full bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-14 space-y-1">
              {NAV_LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block font-display text-6xl font-extrabold tracking-[-0.04em]"
                  >
                    {l.name}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto space-y-3 font-body text-sm">
              <a
                href={SITE.phoneHref}
                className="ink-btn flex items-center justify-center gap-2 rounded-full bg-white py-3.5 font-display text-base font-bold"
              >
                <Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}
              </a>
              <p className="text-center text-ink/70">Open from {SITE.opensAt} daily · {SITE.area}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
