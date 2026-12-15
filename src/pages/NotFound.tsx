import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import { SITE } from "@/data/site";

/** Shown for any address that isn't the home page. */
export default function NotFound() {
  const still = useReducedMotion() ?? false;
  useEffect(() => {
    document.title = "Page not found — Brew Haus Café";
    return () => {
      document.title = "Brew Haus Café — Dadar West, Mumbai";
    };
  }, []);

  return (
    <main className="halftone flex min-h-screen flex-col items-center justify-center bg-mural px-6 py-16 text-center text-ink">
      <motion.svg
        viewBox="0 0 120 120"
        className="h-36 w-36 sm:h-44 sm:w-44"
        initial={still ? false : { rotate: -25, y: -40, opacity: 0 }}
        animate={{ rotate: 18, y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 9 }}
        aria-hidden
      >
        <ellipse cx="60" cy="108" rx="40" ry="6" fill="#17130F" opacity=".18" />
        <path d="M86 52h6a14 14 0 0 1 0 28h-8" fill="none" stroke="#17130F" strokeWidth="6" />
        <path d="M22 40h66l-7 46a14 14 0 0 1-14 12H43a14 14 0 0 1-14-12z" fill="#FBF8F1" stroke="#17130F" strokeWidth="5" strokeLinejoin="round" />
        <ellipse cx="55" cy="40" rx="33" ry="7" fill="#B9773A" stroke="#17130F" strokeWidth="4" />
        <path d="M30 66h52" stroke="#EE7A2C" strokeWidth="7" />
      </motion.svg>

      <p className="mt-6 font-hand text-3xl">oops, wrong table</p>
      <h1 className="mt-1 font-display text-6xl font-extrabold leading-[0.9] tracking-[-0.05em] sm:text-8xl">404</h1>
      <p className="mx-auto mt-5 max-w-sm font-body text-base text-ink/80">
        This page isn't on our floor. The coffee, the menu and the mural wall are all back on the home page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="ink-btn rounded-full bg-white px-6 py-3 font-display text-sm font-bold">
          Back to Brew Haus
        </Link>
        <a
          href={SITE.phoneHref}
          className="ink-btn inline-flex items-center gap-2 rounded-full bg-pendant px-6 py-3 font-display text-sm font-bold"
        >
          <Phone className="h-4 w-4" /> Call the café
        </a>
      </div>
    </main>
  );
}
