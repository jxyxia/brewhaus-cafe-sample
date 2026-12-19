import { Suspense, lazy, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Phone, Star } from "lucide-react";
import { SITE, TICKER } from "@/data/site";
import { hasWebGL, useIsCompact } from "@/lib/device";

const StreetScene = lazy(() => import("./StreetScene"));

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  const still = useReducedMotion() ?? false;
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <motion.span
        className="block"
        initial={still ? false : { y: "105%", rotate: 3 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Yellow highlighter stroke that draws itself behind a word. */
function Marker({ children, delay }: { children: React.ReactNode; delay: number }) {
  const still = useReducedMotion() ?? false;
  return (
    <span className="relative inline-block">
      <svg
        aria-hidden
        viewBox="0 0 300 60"
        preserveAspectRatio="none"
        className="absolute -inset-x-[4%] bottom-[2%] -z-0 h-[52%] w-[108%]"
      >
        <motion.path
          d="M6 38 C 70 22, 160 30, 294 18 L 290 50 C 180 54, 90 52, 10 56 Z"
          fill="#F6CE3B"
          initial={still ? false : { clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 0.7, delay, ease: "easeOut" }}
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

function RatingSticker() {
  const text = `★ ${SITE.rating} ON GOOGLE ★ LOVED IN DADAR `;
  return (
    <a
      href={SITE.reviewUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`Rated ${SITE.rating} on Google. Write a review`}
      className="group relative grid h-28 w-28 place-items-center rounded-full border-2 border-ink bg-chalk shadow-[4px_4px_0_#17130F] transition-transform hover:-rotate-6 sm:h-32 sm:w-32"
    >
      <svg viewBox="0 0 100 100" className="bh-spin absolute inset-1.5" aria-hidden>
        <defs>
          <path id="ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-ink font-display text-[9.4px] font-bold tracking-[0.12em]">
          <textPath href="#ring">{text}</textPath>
        </text>
      </svg>
      <span className="flex flex-col items-center leading-none">
        <span className="font-display text-3xl font-extrabold text-ink">{SITE.rating}</span>
        <span className="mt-0.5 flex text-pendant">
          {[0, 1, 2, 3].map((i) => (
            <Star key={i} className="h-2.5 w-2.5 fill-current" />
          ))}
          <Star className="h-2.5 w-2.5" />
        </span>
      </span>
    </a>
  );
}

function Ticker() {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="absolute inset-x-[-2%] bottom-5 z-20 -rotate-[1.6deg] border-y-2 border-ink bg-ink py-2.5 text-chalk sm:bottom-7">
      <div className="bh-marquee flex w-max items-center gap-6 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.14em] sm:text-base">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-6">
            {t}
            <span className="text-mural" aria-hidden>
              ✺
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const still = useReducedMotion() ?? false;
  const compact = useIsCompact();
  const [webgl] = useState(hasWebGL);
  const [scattered, setScattered] = useState(false);
  const touch = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

  const latteLabel = (
    <div className="pointer-events-none -translate-y-2 whitespace-nowrap rounded-full border-2 border-ink bg-mural px-3 py-1 font-display text-[11px] font-bold text-ink shadow-[3px_3px_0_#17130F] sm:text-xs">
      Biscoff Velvet Latte · ₹199
    </div>
  );

  const pigeonHint = (
    <div
      className={`pointer-events-none flex translate-y-10 flex-col items-center font-hand text-xl leading-none text-ink transition-opacity duration-500 sm:text-2xl ${
        scattered || still ? "opacity-0" : "opacity-100"
      }`}
    >
      <svg width="34" height="26" viewBox="0 0 34 26" fill="none" className="-mb-0.5 rotate-[200deg]" aria-hidden>
        <path d="M3 22 C 10 8, 20 4, 30 6" stroke="#17130F" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 2 L 31 6 L 25 11" stroke="#17130F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="whitespace-nowrap rounded-md border-2 border-ink bg-white px-2 py-0.5">{touch ? "tap the pigeons!" : "wave at the pigeons"}</span>
    </div>
  );

  return (
    <section id="top" className="halftone relative isolate overflow-hidden bg-chalk text-ink">
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col px-5 pb-28 pt-28 sm:px-8 lg:pb-32 lg:pt-36">
        {/* copy */}
        <div className="relative z-10 max-w-xl lg:w-[46%]">
          <motion.div
            initial={still ? false : { opacity: 0, y: 12, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ duration: 0.6, ease }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] shadow-[3px_3px_0_#17130F]"
          >
            <span className="h-2 w-2 rounded-full bg-brick" />
            {SITE.area}
            <span className="font-body font-semibold normal-case tracking-normal text-ink/50">· {SITE.nameDevanagari}</span>
          </motion.div>

          <h1 className="font-display text-[3.15rem] font-extrabold leading-[0.9] tracking-[-0.045em] sm:text-7xl lg:text-[4.9rem] xl:text-[5.4rem]">
            <Line delay={0.1}>Tucked behind</Line>
            <Line delay={0.22}>
              the <Marker delay={1.0}>bustle</Marker>
            </Line>
            <Line delay={0.34}>
              of Dadar<span className="text-pendant">.</span>
            </Line>
          </h1>

          <motion.p
            initial={still ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
            className="mt-6 max-w-md font-body text-base leading-relaxed text-ink/70 sm:text-lg"
          >
            Coffee, comfort plates and a sunny white room near Kabutar Khana, where the city slows down one cup at a
            time. Doors open at {SITE.opensAt}, every day.
          </motion.p>

          <motion.div
            initial={still ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a href="#menu" className="ink-btn rounded-full bg-mural px-6 py-3 font-display text-sm font-bold">
              See the menu
            </a>
            <a
              href={SITE.phoneHref}
              className="ink-btn inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-display text-sm font-bold"
            >
              <Phone className="h-4 w-4" />
              Call to book
            </a>
          </motion.div>

          <motion.ul
            initial={still ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="mt-8 hidden flex-wrap gap-x-5 gap-y-2 font-body text-sm text-ink/60 sm:flex"
          >
            {["Dine-in", "Kerbside pickup", "No-contact delivery"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rotate-45 bg-pendant" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* 3D street corner */}
        <div className="relative -mx-5 mt-2 h-[44vh] min-h-[330px] sm:-mx-8 lg:absolute lg:inset-y-0 lg:left-[40%] lg:right-[min(0px,calc((80rem-100vw)/2))] lg:m-0 lg:h-auto">
          {webgl ? (
            <Suspense fallback={null}>
              <StreetScene
                compact={compact}
                still={still}
                onScatter={() => setScattered(true)}
                latteLabel={latteLabel}
                pigeonHint={pigeonHint}
              />
            </Suspense>
          ) : (
            <div className="flex h-full items-center justify-center p-8">
              <img
                src="/images/interior.jpg"
                alt="Inside Brew Haus Café: the yellow mural wall and orange pendant lamps"
                className="max-h-full -rotate-2 border-[10px] border-white object-cover shadow-[6px_6px_0_#17130F]"
              />
            </div>
          )}

          <motion.div
            initial={still ? false : { scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 14, delay: 1.5 }}
            className="absolute left-4 top-0 z-10 origin-top-left scale-[0.8] sm:left-8 sm:scale-100 lg:left-auto lg:right-4 lg:top-[13%]"
          >
            <RatingSticker />
          </motion.div>
        </div>

        <a
          href="#about"
          className="absolute bottom-[5.5rem] right-5 z-20 hidden items-center gap-1.5 rounded-md border-2 border-ink bg-white px-2.5 py-0.5 font-hand text-xl text-ink transition-colors hover:bg-mural sm:right-8 lg:flex"
        >
          scroll to walk inside
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>

      <Ticker />
    </section>
  );
}
