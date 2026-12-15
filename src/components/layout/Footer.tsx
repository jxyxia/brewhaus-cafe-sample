import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, MapPin, Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { useOpenStatus } from "@/lib/hours";

const WORD = "Brew Haus";

export default function Footer() {
  const still = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const seen = useInView(wordRef, { once: true, margin: "-10% 0px" });
  const status = useOpenStatus();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const cupTurn = useTransform(scrollYProgress, [0, 1], [-30, 0]);

  return (
    <footer ref={ref} className="halftone relative overflow-hidden bg-mural text-ink">
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-20 sm:px-8 sm:pt-24">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div>
            <p className="font-hand text-2xl">{SITE.nameDevanagari}</p>
            <p className="mt-2 max-w-xs font-body text-[0.98rem] leading-relaxed text-ink/80">
              A neighbourhood café tucked behind the bustle of Dadar West. Pull up a chair.
            </p>
            <div
              className={`mt-5 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 font-display text-xs font-bold shadow-[3px_3px_0_#17130F]`}
            >
              <span className={`h-2 w-2 rounded-full ${status.open ? "bg-leaf" : "bg-brick"}`} />
              {status.label}
              <span className="font-body font-medium text-ink/60">· {status.detail}</span>
            </div>
          </div>

          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-ink/55">Find us</p>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex gap-2 font-body text-sm leading-relaxed hover:underline"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {SITE.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </a>
            <a href={SITE.phoneHref} className="mt-3 flex items-center gap-2 font-body text-sm font-semibold hover:underline">
              <Phone className="h-4 w-4" /> {SITE.phoneDisplay}
            </a>
          </div>

          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-ink/55">Hours</p>
            <p className="mt-3 font-body text-sm font-semibold">{SITE.hours.label}</p>
            <p className="font-body text-sm text-ink/70">{SITE.hours.days}</p>
            <p className="mt-6 font-display text-xs font-bold uppercase tracking-[0.16em] text-ink/55">Explore</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-body text-sm font-semibold underline-offset-4 hover:underline">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
            }}
            aria-label="Back to top"
            className="ink-btn group grid h-16 w-16 place-items-center self-start rounded-full bg-white"
          >
            <ArrowUp className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-1" />
          </a>
        </div>

        {/* giant wordmark, letters bounce up when it scrolls in */}
        <div ref={wordRef} className="relative mt-16 select-none" aria-hidden>
          <div className="flex justify-center whitespace-nowrap font-display text-[19vw] font-extrabold leading-[0.8] tracking-[-0.06em] md:text-[11.5rem] lg:text-[13.5rem]">
            {WORD.split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={still ? false : { y: "60%", opacity: 0, rotate: i % 2 ? 8 : -8 }}
                animate={seen ? { y: 0, opacity: 1, rotate: 0 } : undefined}
                transition={{ type: "spring", stiffness: 300, damping: 16, delay: i * 0.05 }}
                className={`inline-block ${ch === " " ? "w-[0.22em]" : ""} ${i >= 5 ? "text-white [-webkit-text-stroke:6px_#17130F] [paint-order:stroke_fill]" : ""}`}
              >
                {ch === " " ? " " : ch}
              </motion.span>
            ))}
          </div>
          <motion.svg
            style={{ rotate: still ? 0 : cupTurn }}
            viewBox="0 0 64 64"
            className="absolute -top-8 right-[3%] h-14 w-14 sm:-top-12 sm:h-24 sm:w-24"
          >
            <path d="M24 6c-3 4 3 6 0 10M34 4c-3 4 3 6 0 10" fill="none" stroke="#17130F" strokeWidth="3" strokeLinecap="round" />
            <path d="M46 28h4a8 8 0 0 1 0 16h-5" fill="none" stroke="#17130F" strokeWidth="4" />
            <path d="M10 22h38l-4 26a8 8 0 0 1-8 7H22a8 8 0 0 1-8-7z" fill="#EE7A2C" stroke="#17130F" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M12 30h34" stroke="#FBF8F1" strokeWidth="4" />
            <ellipse cx="29" cy="59" rx="22" ry="3" fill="#17130F" opacity=".2" />
          </motion.svg>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t-2 border-ink pt-5 font-body text-xs text-ink/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Brew Haus Café, Dadar West, Mumbai.</p>
          <p>Prices and hours can change, so call ahead if you're travelling in.</p>
        </div>
      </div>
    </footer>
  );
}
