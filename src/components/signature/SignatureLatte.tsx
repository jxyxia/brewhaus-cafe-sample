import { Suspense, lazy, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Check, Phone } from "lucide-react";
import { SITE } from "@/data/site";
import { hasWebGL, useIsCompact } from "@/lib/device";

const LatteScene = lazy(() => import("./LatteScene"));

/** Steps follow the menu's own description: "a smooth latte with crushed biscoff inside & on top, finished with a dusting of warm spice." */
const STEPS = [
  { title: "Espresso", note: "The base of every latte.", at: 0.04 },
  { title: "Steamed milk", note: "Poured in for the smooth, velvety body.", at: 0.28 },
  { title: "Crushed Biscoff", note: "Inside the cup and all around the rim.", at: 0.52 },
  { title: "Warm spice", note: "A final dusting on top.", at: 0.74 },
];
const DONE = 0.9;

function useStep(progress: MotionValue<number>) {
  const [step, setStep] = useState(0);
  useMotionValueEvent(progress, "change", (p) => {
    let s = 0;
    STEPS.forEach((st, i) => {
      if (p >= st.at) s = i;
    });
    if (p >= DONE) s = STEPS.length;
    setStep(s);
  });
  return step;
}

function Steps({ step, compact }: { step: number; compact: boolean }) {
  return (
    <ol className={compact ? "flex gap-2" : "mt-8 space-y-3"}>
      {STEPS.map((s, i) => {
        const done = i < step;
        const current = i === step;
        if (compact)
          return (
            <li
              key={s.title}
              className={`h-2 flex-1 rounded-full border-2 border-ink transition-colors duration-300 ${
                done || current ? "bg-ink" : "bg-white"
              }`}
              aria-label={`${s.title}${done ? ", done" : ""}`}
            />
          );
        return (
          <li
            key={s.title}
            className={`flex items-start gap-3.5 rounded-2xl border-2 px-4 py-3 transition-all duration-300 ${
              current ? "translate-x-2 border-ink bg-white shadow-[4px_4px_0_#17130F]" : "border-transparent"
            }`}
          >
            <span
              className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink font-display text-xs font-bold transition-colors ${
                done ? "bg-ink text-mural" : current ? "bg-pendant text-ink" : "bg-transparent text-ink/60"
              }`}
            >
              {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
            </span>
            <span>
              <span className={`block font-display text-lg font-bold leading-tight ${done || current ? "" : "text-ink/50"}`}>
                {s.title}
              </span>
              <span className={`block font-body text-sm ${current ? "text-ink/70" : "text-ink/40"}`}>{s.note}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function PriceSticker({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: -8 }}
          exit={{ scale: 0, rotate: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 15 }}
          className="absolute right-[6%] top-[18%] z-10 grid h-24 w-24 place-items-center rounded-full border-2 border-ink bg-brick text-center text-white shadow-[4px_4px_0_#17130F] sm:h-28 sm:w-28 lg:right-[10%]"
        >
          <span className="font-display leading-none">
            <span className="block text-3xl font-extrabold sm:text-4xl">₹199</span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em]">and it's yours</span>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function BigWords({ progress }: { progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 1], ["4%", "-38%"]);
  return (
    <motion.div
      aria-hidden
      style={{ x, WebkitTextStroke: "2px rgba(23,19,15,0.16)" }}
      className="pointer-events-none absolute bottom-[8%] left-0 whitespace-nowrap font-display text-[22vw] font-extrabold leading-none tracking-[-0.05em] text-transparent lg:bottom-[2%] lg:text-[15vw]"
    >
      Biscoff · Velvet · Latte ·
    </motion.div>
  );
}

function Header() {
  return (
    <>
      <p className="mb-3 inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.16em] shadow-[3px_3px_0_#17130F]">
        ★ The house favourite
      </p>
      <h2 className="font-display text-[2.6rem] font-extrabold leading-[0.92] tracking-[-0.045em] sm:text-6xl lg:text-[4.4rem]">
        Biscoff Velvet Latte
      </h2>
    </>
  );
}

function Actions() {
  return (
    <div className="flex flex-wrap gap-3">
      <a href="#menu" className="ink-btn rounded-full bg-ink px-5 py-2.5 font-display text-sm font-bold text-chalk">
        See the full menu
      </a>
      <a href={SITE.phoneHref} className="ink-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-sm font-bold">
        <Phone className="h-4 w-4" /> Call the café
      </a>
    </div>
  );
}

function StaticLatte() {
  return (
    <section id="signature" className="halftone bg-mural px-5 py-24 text-ink sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <Header />
          <p className="mt-5 max-w-md font-body text-lg text-ink/75">
            A smooth latte with crushed Biscoff inside and on top, finished with a dusting of warm spice. ₹199.
          </p>
          <Steps step={STEPS.length} compact={false} />
          <div className="mt-8">
            <Actions />
          </div>
        </div>
        <img
          src="/images/cappuccino.jpg"
          alt="A Biscoff Velvet Latte with a crumb rim, on a white saucer"
          loading="lazy"
          className="mx-auto w-full max-w-sm rotate-2 border-[10px] border-white object-cover shadow-[8px_8px_0_#17130F]"
        />
      </div>
    </section>
  );
}

export default function SignatureLatte() {
  const still = useReducedMotion() ?? false;
  const compact = useIsCompact();
  const [webgl] = useState(hasWebGL);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const step = useStep(scrollYProgress);
  const finished = step === STEPS.length;

  if (still || !webgl) return <StaticLatte />;

  return (
    <section id="signature" ref={ref} className="relative h-[340vh] bg-mural text-ink" aria-label="How the Biscoff Velvet Latte is made">
      <div className="halftone sticky top-0 h-[100svh] overflow-hidden">
        <BigWords progress={scrollYProgress} />

        <div className="absolute inset-0 lg:left-[38%]">
          <Suspense fallback={null}>
            <LatteScene progress={scrollYProgress} compact={compact} />
          </Suspense>
          <PriceSticker show={finished} />
        </div>

        {compact ? (
          <div className="absolute inset-x-4 top-20 z-10 sm:inset-x-8">
            <Header />
            <div className="absolute inset-x-0 top-[calc(100svh-15rem)] rounded-[1.4rem] border-2 border-ink bg-white p-5 shadow-[5px_5px_0_#17130F]">
              <Steps step={step} compact />
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-3"
                >
                  {finished ? (
                    <Actions />
                  ) : (
                    <>
                      <p className="font-display text-xl font-bold">
                        {step + 1}. {STEPS[step].title}
                      </p>
                      <p className="font-body text-sm text-ink/70">{STEPS[step].note}</p>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-8">
            <div className="w-[38%] max-w-md">
              <Header />
              <p className="mt-4 font-body text-base text-ink/75">Scroll to build one, step by step.</p>
              <Steps step={step} compact={false} />
              <motion.div animate={{ opacity: finished ? 1 : 0, y: finished ? 0 : 10 }} className="mt-7">
                <Actions />
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
