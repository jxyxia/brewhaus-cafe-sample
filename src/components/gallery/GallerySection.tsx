import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Hand } from "lucide-react";
import { GALLERY, type Photo } from "@/data/gallery";
import { SITE } from "@/data/site";
import PhotoViewer from "./PhotoViewer";

const SPACING = 250; // px between pegs
const SAG = 46; // how far the washing line droops in the middle

function Polaroid({
  photo,
  index,
  slot,
  t,
  onOpen,
  dragging,
}: {
  photo: Photo;
  index: number;
  slot: number;
  t: number;
  onOpen: () => void;
  dragging: React.MutableRefObject<boolean>;
}) {
  const still = useReducedMotion() ?? false;
  const tilt = ((index * 37) % 9) - 4; // -4..4 degrees, fixed per photo
  const drop = SAG * 4 * t * (1 - t);
  return (
    <div className="absolute top-0" style={{ left: slot * SPACING + 40, transform: `translateY(${drop}px)` }}>
      {/* clothes peg */}
      <div className="absolute left-1/2 top-[-14px] z-10 h-9 w-3.5 -translate-x-1/2 rounded-[3px] border-2 border-ink bg-[#D9A766]">
        <div className="mx-auto mt-3 h-1 w-full bg-ink/40" />
      </div>
      <div
        className={still ? "" : "bh-swing"}
        style={{
          transformOrigin: "50% -10px",
          animationDuration: `${3.6 + (index % 4) * 0.5}s`,
          animationDelay: `${-index * 0.7}s`,
        }}
      >
        <div style={{ transform: `rotate(${tilt}deg)` }}>
        <button
          type="button"
          onClick={() => !dragging.current && onOpen()}
          aria-label={`Open photo: ${photo.caption}`}
          className="group block w-[200px] bg-white p-3 pb-2 text-left shadow-[5px_6px_0_rgba(23,19,15,0.85)] outline-none ring-ink ring-offset-2 transition-transform duration-300 hover:-translate-y-2 hover:scale-[1.04] focus-visible:ring-2 sm:w-[210px]"
        >
          <div className="aspect-square overflow-hidden bg-ink/10">
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <p className="mt-1.5 truncate text-center font-hand text-[1.35rem] leading-tight text-ink">{photo.caption}</p>
        </button>
        </div>
      </div>
    </div>
  );
}

function Line({
  photos,
  offset,
  shift,
  onOpen,
}: {
  photos: Photo[];
  offset: number;
  shift: MotionValue<number>;
  onOpen: (i: number) => void;
}) {
  const still = useReducedMotion() ?? false;
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const width = photos.length * SPACING + 80;

  return (
    <div ref={frame} className="relative h-[330px] overflow-visible">
      <motion.div style={{ x: still ? 0 : shift }} className="absolute left-0 top-0 h-full">
        <motion.div
          drag={still ? false : "x"}
          dragConstraints={{ left: -(width - 320), right: 40 }}
          dragElastic={0.12}
          onDragStart={() => (dragging.current = true)}
          onDragEnd={() => setTimeout(() => (dragging.current = false), 60)}
          className="relative h-full cursor-grab active:cursor-grabbing"
          style={{ width }}
        >
          <svg className="pointer-events-none absolute left-0 top-0 h-24 overflow-visible" width={width} aria-hidden>
            <path
              d={`M0 0 Q ${width / 2} ${SAG * 2} ${width} 0`}
              fill="none"
              stroke="#17130F"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          {photos.map((p, i) => {
            const x = i * SPACING + 40 + 105;
            return (
              <Polaroid
                key={p.src}
                photo={p}
                index={i + offset}
                slot={i}
                t={x / width}
                onOpen={() => onOpen(i + offset)}
                dragging={dragging}
              />
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function GallerySection() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const shiftA = useTransform(scrollYProgress, [0, 1], [60, -260]);
  const shiftB = useTransform(scrollYProgress, [0, 1], [-320, 20]);
  const first = GALLERY.slice(0, 5);
  const second = GALLERY.slice(5);

  return (
    <section id="gallery" ref={ref} className="halftone relative overflow-hidden bg-sky py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-hand text-2xl text-white">hung out to dry</p>
            <h2 className="font-display text-5xl font-extrabold leading-[0.92] tracking-[-0.045em] text-white [text-shadow:4px_4px_0_#17130F] sm:text-7xl">
              The Haus feeling
            </h2>
          </div>
          <p className="flex max-w-xs items-center gap-2 font-body text-sm font-semibold text-ink/80">
            <Hand className="h-4 w-4 shrink-0" />
            Drag the lines, tap a photo to open it.
          </p>
        </div>
      </div>

      <div className="mt-14 space-y-4">
        <Line photos={first} offset={0} shift={shiftA} onOpen={setOpen} />
        <div className="pl-[8vw]">
          <Line photos={second} offset={first.length} shift={shiftB} onOpen={setOpen} />
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-6xl px-5 sm:px-8">
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="ink-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-sm font-bold"
        >
          Been in? See more photos on Google <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <PhotoViewer photos={GALLERY} index={open} onChange={setOpen} />
    </section>
  );
}
