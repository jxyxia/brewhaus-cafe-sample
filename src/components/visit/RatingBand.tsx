import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { SITE } from "@/data/site";

/** The café's Google rating, counted up as it scrolls in. No invented reviews. */
export default function RatingBand() {
  const still = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-20% 0px" });
  const [value, setValue] = useState(still ? SITE.rating : 0);

  useEffect(() => {
    if (!seen || still) return;
    const c = animate(0, SITE.rating, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: setValue });
    return () => c.stop();
  }, [seen, still]);

  const fill = value / 5;

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-chalk sm:py-24" aria-label="Google rating">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] halftone" style={{ filter: "invert(1)" }} />
      <div ref={ref} className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-5 sm:px-8 md:flex-row md:justify-between">
        <div className="flex items-center gap-6 sm:gap-8">
          <span className="font-display text-[7rem] font-extrabold leading-none tracking-[-0.06em] text-mural sm:text-[9rem]">
            {value.toFixed(1)}
          </span>
          <div>
            <div className="relative flex gap-1" aria-label={`${SITE.rating} out of 5 stars`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="relative h-8 w-8 sm:h-10 sm:w-10">
                  <Star className="absolute inset-0 h-full w-full text-chalk/25" strokeWidth={1.5} />
                  <span
                    className="absolute inset-0 overflow-hidden"
                    style={{ width: `${Math.max(0, Math.min(1, fill * 5 - i)) * 100}%` }}
                  >
                    <Star className="h-8 w-8 fill-pendant text-pendant sm:h-10 sm:w-10" strokeWidth={1.5} />
                  </span>
                </span>
              ))}
            </div>
            <p className="mt-3 font-display text-lg font-bold sm:text-xl">on Google</p>
            <p className="font-hand text-xl text-chalk/60">from people who've sat in these chairs</p>
          </div>
        </div>

        <motion.div
          initial={still ? false : { opacity: 0, y: 20 }}
          animate={seen ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-chalk bg-mural px-5 py-3 font-display text-sm font-bold text-ink shadow-[4px_4px_0_#FBF8F1] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            Read the reviews <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={SITE.reviewUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-chalk px-5 py-3 font-display text-sm font-bold text-chalk transition-colors hover:bg-chalk hover:text-ink"
          >
            Been in? Leave one <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
