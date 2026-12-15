import { forwardRef, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion, useInView } from "framer-motion";
import { Phone } from "lucide-react";
import { MENU, MENU_CATEGORIES, type MenuItem } from "@/data/menu";
import { SITE } from "@/data/site";

const TINT: Record<MenuItem["tint"], string> = {
  mural: "#F6CE3B",
  pendant: "#EE7A2C",
  sky: "#4BA3E3",
  bloom: "#E8559A",
  leaf: "#3E8E5A",
  brick: "#E5432F",
};

/** Small ink drawings for dishes we don't have a photo of. */
function Art({ kind }: { kind: NonNullable<MenuItem["art"]> }) {
  const ink = { stroke: "#17130F", strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  if (kind === "cheesecake")
    return (
      <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden>
        <ellipse cx="80" cy="100" rx="62" ry="10" fill="#17130F" opacity=".15" />
        <path d="M24 78 L118 46 L136 70 L136 92 L24 100 Z" fill="#F4E6C8" {...ink} />
        <path d="M24 78 L118 46 L136 70 L42 96 Z" fill="#FBF3E4" {...ink} />
        <path d="M24 92 L136 82 L136 92 L24 100 Z" fill="#B9773A" {...ink} />
        <path d="M30 78 C 60 70, 90 58, 116 50" stroke="#B9773A" strokeWidth="7" strokeLinecap="round" fill="none" />
        {[44, 66, 88, 104].map((x, i) => (
          <circle key={x} cx={x} cy={74 - i * 6} r="3" fill="#8E5524" />
        ))}
      </svg>
    );
  if (kind === "sub")
    return (
      <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden>
        <ellipse cx="80" cy="102" rx="64" ry="9" fill="#17130F" opacity=".15" />
        <rect x="18" y="66" width="124" height="22" rx="8" fill="#D9A766" {...ink} />
        <path d="M22 66 C 40 56, 60 70, 80 60 S 120 70, 138 62" stroke="#3E8E5A" strokeWidth="8" fill="none" strokeLinecap="round" />
        <rect x="24" y="56" width="112" height="12" rx="4" fill="#FBF3E4" {...ink} />
        <path d="M28 56 C 50 50, 70 60, 92 52 S 124 58, 134 54" stroke="#E5432F" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="18" y="34" width="124" height="22" rx="10" fill="#C98B4B" {...ink} />
        {[36, 58, 80, 102, 124].map((x) => (
          <path key={x} d={`M${x} 40 l6 4`} {...ink} strokeWidth={2} />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden>
      <ellipse cx="80" cy="66" rx="66" ry="44" fill="#FFFFFF" {...ink} />
      <ellipse cx="80" cy="66" rx="50" ry="31" fill="none" stroke="#17130F" strokeOpacity=".25" strokeWidth="2" />
      <ellipse cx="56" cy="58" rx="18" ry="12" fill="#F6CE3B" {...ink} />
      <ellipse cx="102" cy="56" rx="20" ry="13" fill="#E5432F" {...ink} />
      <ellipse cx="80" cy="82" rx="22" ry="11" fill="#3E8E5A" {...ink} />
      <path d="M96 52 l8 6 M54 54 l6 6" {...ink} strokeWidth={2} />
    </svg>
  );
}

const Card = forwardRef<HTMLLIElement, { item: MenuItem; index: number }>(function Card({ item, index }, liRef) {
  const still = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50 });
  const rest = (index % 3) - 1; // -1, 0 or 1 degrees, so the grid looks hand-pinned

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({ x: (0.5 - py) * 10, y: (px - 0.5) * 12, gx: px * 100, gy: py * 100 });
  };

  return (
    <motion.li
      ref={liRef}
      layout={!still}
      initial={still ? false : { opacity: 0, y: 30, rotate: rest * 4 }}
      animate={{ opacity: 1, y: 0, rotate: rest * 0.8 }}
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 220, damping: 22, delay: still ? 0 : index * 0.04 }}
      className={item.featured ? "sm:col-span-2" : ""}
      style={{ perspective: 900 }}
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0, gx: 50, gy: 50 })}
        className="group relative h-full overflow-hidden rounded-[1.4rem] border-2 border-ink bg-white shadow-[5px_5px_0_#17130F] transition-[transform,box-shadow] duration-200 ease-out hover:shadow-[8px_8px_0_#17130F]"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transformStyle: "preserve-3d" }}
      >
        <div className="relative">
        <div
          className={`relative overflow-hidden border-b-2 border-ink ${item.featured ? "aspect-[4/3] sm:aspect-[8/3]" : "aspect-[4/3]"}`}
          style={{ backgroundColor: TINT[item.tint] }}
        >
          {item.photo ? (
            <img
              src={item.photo}
              alt={item.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
            />
          ) : (
            <div className="halftone flex h-full w-full items-center justify-center p-6 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-110">
              <div className="h-full max-h-40 w-full max-w-56">
                <Art kind={item.art!} />
              </div>
            </div>
          )}
          {/* glare that follows the pointer */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.35), transparent 55%)` }}
          />
          {item.featured && (
            <span className="absolute left-3 top-3 -rotate-3 rounded-full border-2 border-ink bg-white px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.14em] shadow-[2px_2px_0_#17130F]">
              ★ House favourite
            </span>
          )}
        </div>



        <span
            className="absolute -bottom-8 right-3 z-10 grid h-16 w-16 rotate-[8deg] place-items-center rounded-full border-2 border-ink font-display text-lg font-extrabold shadow-[3px_3px_0_#17130F] transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110"
            style={{
              backgroundColor: TINT[item.tint],
              color: item.tint === "mural" ? "#17130F" : "#FFFFFF",
            }}
          >
            ₹{item.price}
          </span>
        </div>

        <div className="p-5 pr-20 pt-5">
          <p className="mb-1 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-ink/45">{item.category}</p>
          <h3 className="font-display text-xl font-extrabold leading-tight tracking-[-0.02em] sm:text-[1.35rem]">{item.name}</h3>
          <p className="mt-2 font-body text-[0.92rem] leading-relaxed text-ink/65">{item.description}</p>
        </div>
      </div>
    </motion.li>
  );
});

export default function MenuSection() {
  const still = useReducedMotion() ?? false;
  const [active, setActive] = useState<(typeof MENU_CATEGORIES)[number]>("All");
  const head = useRef<HTMLDivElement>(null);
  const seen = useInView(head, { once: true, margin: "-15% 0px" });
  const items = active === "All" ? MENU : MENU.filter((m) => m.category === active);

  return (
    <section id="menu" className="relative overflow-hidden bg-chalk px-5 py-24 text-ink sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div ref={head} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={still ? false : { opacity: 0, rotate: -8 }}
              animate={seen ? { opacity: 1, rotate: -3 } : undefined}
              className="font-hand text-2xl text-pendant"
            >
              what's on the counter
            </motion.p>
            <h2 className="font-display text-5xl font-extrabold leading-[0.92] tracking-[-0.045em] sm:text-7xl">
              {"The menu".split("").map((ch, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={still ? false : { y: "110%", opacity: 0 }}
                  animate={seen ? { y: 0, opacity: 1 } : undefined}
                  transition={{ delay: i * 0.035, type: "spring", stiffness: 300, damping: 18 }}
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
            </h2>
          </div>
          <p className="max-w-xs font-body text-ink/65">
            A taste of what Brew Haus serves. Call or drop by for the full list on the day.
          </p>
        </div>

        {/* category filter */}
        <LayoutGroup>
          <div className="-mx-5 mt-10 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" role="tablist" aria-label="Menu categories">
            <div className="flex w-max gap-2">
              {MENU_CATEGORIES.map((c) => {
                const on = c === active;
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(c)}
                    className={`relative rounded-full border-2 border-ink px-4 py-2 font-display text-sm font-bold transition-colors ${
                      on ? "text-ink" : "bg-white text-ink/70 hover:text-ink"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="menu-pill"
                        className="absolute inset-0 -z-0 rounded-full bg-mural shadow-[3px_3px_0_#17130F]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{c}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.ul layout={!still} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {items.map((item, i) => (
                <Card key={item.name} item={item} index={i} />
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[1.4rem] border-2 border-dashed border-ink/40 p-5 sm:flex-row sm:items-center">
          <p className="font-body text-sm text-ink/60">
            {SITE.priceForOne} · GST & service charge applicable · Dine-in, kerbside pickup or no-contact delivery
          </p>
          <a
            href={SITE.phoneHref}
            className="ink-btn inline-flex shrink-0 items-center gap-2 rounded-full bg-pendant px-5 py-2.5 font-display text-sm font-bold"
          >
            <Phone className="h-4 w-4" /> Call to order
          </a>
        </div>
      </div>
    </section>
  );
}
