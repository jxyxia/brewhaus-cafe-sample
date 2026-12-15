import { Suspense, lazy, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { hasWebGL, useIsCompact } from "@/lib/device";

const InteriorScene = lazy(() => import("./InteriorScene"));

/** Copy drawn from the café's own site; services from its public listings. */
const STOPS = [
  {
    n: "01",
    tag: "Step inside",
    title: (
      <>
        A second home, <span className="text-pendant">just off</span> the street.
      </>
    ),
    body: "Tucked behind the bustle of Dadar, Brew Haus is where the city slows down, one cup at a time. Students, creatives and anyone who thinks a good coffee deserves a good setting have made it their spot.",
    side: "left" as const,
    photo: { src: "/images/interior.jpg", alt: "The café's yellow mural wall and orange pendant lamps" },
  },
  {
    n: "02",
    tag: "The mural wall",
    title: (
      <>
        Sunlit corners and a wall <span className="text-sky">full of stories.</span>
      </>
    ),
    body: "A hand-drawn café street runs the length of the room, with red and blue umbrellas, under warm orange pendants. Plants, light and good energy in every corner.",
    side: "right" as const,
    photo: { src: "/images/waffles.jpg", alt: "Waffle Pops on a table at Brew Haus" },
  },
  {
    n: "03",
    tag: "The brew bar",
    title: (
      <>
        Every cup is a <span className="text-brick">conversation.</span>
      </>
    ),
    body: "Brewed with intention, plated with care. Pull up a chair to dine in, or grab it as a kerbside pickup or no-contact delivery.",
    side: "left" as const,
    photo: { src: "/images/cappuccino.jpg", alt: "A Biscoff Velvet Latte with a crumb rim" },
  },
];

const WINDOWS: [number, number, number, number][] = [
  [-1, 0, 0.24, 0.31],
  [0.36, 0.42, 0.58, 0.64],
  [0.69, 0.75, 1, 1.1],
];

function Stop({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const s = STOPS[i];
  const [a, b, c, d] = WINDOWS[i];
  const opacity = useTransform(progress, [a, b, c, d], [0, 1, 1, 0]);
  const y = useTransform(progress, [a, b, c, d], [40, 0, 0, -40]);
  const rotate = useTransform(progress, [a, b, c, d], [s.side === "left" ? -6 : 6, s.side === "left" ? -1.5 : 1.5, s.side === "left" ? -1.5 : 1.5, 0]);
  const pointer = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));

  return (
    <motion.article
      style={{ opacity, y, rotate, pointerEvents: pointer }}
      className={`absolute bottom-24 left-4 right-4 z-10 max-w-md rounded-[1.6rem] border-2 border-ink bg-white p-6 shadow-[6px_6px_0_#17130F] sm:left-8 sm:right-auto sm:p-7 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 ${
        s.side === "right" ? "lg:left-auto lg:right-10" : "lg:left-10"
      }`}
    >
      <p className="mb-3 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.18em] text-ink/60">
        <span className="rounded-full bg-mural px-2 py-0.5 text-ink">{s.n}</span>
        {s.tag}
      </p>
      <h3 className="font-display text-[1.75rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-4xl">{s.title}</h3>
      <p className="mt-3 font-body text-[0.95rem] leading-relaxed text-ink/70 sm:text-base">{s.body}</p>
    </motion.article>
  );
}

function Rail({ progress }: { progress: MotionValue<number> }) {
  const width = useTransform(progress, [0, 1], ["0%", "100%"]);
  return (
    <div className="absolute inset-x-4 bottom-6 z-10 mx-auto max-w-md sm:inset-x-8 lg:bottom-8">
      <div className="mb-2 flex justify-between font-hand text-lg leading-none text-ink/70">
        {STOPS.map((s) => (
          <span key={s.n}>{s.tag.toLowerCase()}</span>
        ))}
      </div>
      <div className="h-2.5 overflow-hidden rounded-full border-2 border-ink bg-white">
        <motion.div style={{ width }} className="h-full bg-pendant" />
      </div>
    </div>
  );
}

/** For reduced motion or no WebGL: the same three stops, as photo cards. */
function StaticStory() {
  return (
    <section id="about" className="halftone bg-chalk px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-hand text-2xl text-ink/70">come on in</p>
        <h2 className="font-display text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl">Inside Brew Haus</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {STOPS.map((s, i) => (
            <article
              key={s.n}
              className={`overflow-hidden rounded-[1.6rem] border-2 border-ink bg-white shadow-[6px_6px_0_#17130F] ${
                i % 2 ? "md:rotate-1" : "md:-rotate-1"
              }`}
            >
              <img src={s.photo.src} alt={s.photo.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <p className="mb-2 font-display text-xs font-bold uppercase tracking-[0.18em] text-ink/60">
                  {s.n} · {s.tag}
                </p>
                <h3 className="font-display text-2xl font-extrabold leading-tight tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-2 font-body text-[0.95rem] leading-relaxed text-ink/70">{s.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function WalkInside() {
  const still = useReducedMotion() ?? false;
  const compact = useIsCompact();
  const [webgl] = useState(hasWebGL);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const intro = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  if (still || !webgl) return <StaticStory />;

  return (
    <section id="about" ref={ref} className="relative h-[420vh] bg-chalk" aria-label="Walk inside Brew Haus">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Suspense fallback={<div className="halftone absolute inset-0 bg-chalk" />}>
          <InteriorScene progress={scrollYProgress} compact={compact} />
        </Suspense>

        {/* soft vignette so the cards read over the room */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(23,19,15,0.18))" }}
        />

        <motion.p
          style={{ opacity: intro }}
          className="absolute left-1/2 top-24 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-mural px-4 py-1.5 font-display text-sm font-bold shadow-[3px_3px_0_#17130F] sm:top-28"
        >
          Come on in, the door's open
        </motion.p>

        {STOPS.map((_, i) => (
          <Stop key={i} i={i} progress={scrollYProgress} />
        ))}
        <Rail progress={scrollYProgress} />
      </div>
    </section>
  );
}
