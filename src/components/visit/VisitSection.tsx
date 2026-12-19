import { Suspense, lazy, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { SITE } from "@/data/site";
import { hasWebGL, useIsCompact } from "@/lib/device";
import { useOpenStatus } from "@/lib/hours";

const MapScene = lazy(() => import("./MapScene"));

function StatusBadge() {
  const s = useOpenStatus();
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border-2 border-ink px-4 py-2 font-display text-sm font-bold shadow-[3px_3px_0_#17130F] ${
        s.open ? "bg-[#BFE8C9]" : "bg-[#F6D4CF]"
      }`}
      role="status"
    >
      <span className="relative flex h-2.5 w-2.5">
        {s.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-70" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${s.open ? "bg-leaf" : "bg-brick"}`} />
      </span>
      {s.label}
      <span className="font-body font-medium text-ink/65">· {s.detail}</span>
    </div>
  );
}

function Row({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 border-t-2 border-dashed border-ink/20 py-5 first:border-t-0 first:pt-0">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-mural">{icon}</span>
      <div>
        <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-ink/50">{title}</p>
        <div className="mt-1 font-body text-[0.98rem] leading-relaxed text-ink">{children}</div>
      </div>
    </div>
  );
}

export default function VisitSection() {
  const still = useReducedMotion() ?? false;
  const compact = useIsCompact();
  const [webgl] = useState(hasWebGL);
  const section = useRef<HTMLElement>(null);
  const seen = useInView(section, { once: true, amount: 0.12 });

  const cafeLabel = (
    <div className="pointer-events-none whitespace-nowrap rounded-full border-2 border-ink bg-mural px-3 py-1 font-display text-xs font-extrabold shadow-[3px_3px_0_#17130F] sm:text-sm">
      Brew Haus ☕
    </div>
  );

  return (
    <section id="visit" ref={section} className="relative overflow-hidden bg-chalk px-5 py-24 text-ink sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div>
          <motion.p
            initial={still ? false : { opacity: 0, rotate: -8 }}
            animate={seen ? { opacity: 1, rotate: -3 } : undefined}
            className="mb-3 origin-left font-hand text-2xl text-pendant"
          >
            we'd love to see you
          </motion.p>
          <h2 className="font-display text-5xl font-extrabold leading-[0.92] tracking-[-0.045em] sm:text-7xl">
            Come find us<span className="text-pendant">.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-stretch">
          {/* details */}
          <motion.div
            initial={still ? false : { opacity: 0, y: 30, rotate: -2 }}
            animate={seen ? { opacity: 1, y: 0, rotate: -0.6 } : undefined}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            className="rounded-[1.6rem] border-2 border-ink bg-white p-6 shadow-[6px_6px_0_#17130F] sm:p-8"
          >
            <StatusBadge />
            <div className="mt-7">
              <Row icon={<MapPin className="h-4.5 w-4.5" />} title="Address">
                {SITE.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </Row>
              <Row icon={<Clock className="h-4.5 w-4.5" />} title="Hours">
                <span className="block font-semibold">{SITE.hours.label}</span>
                <span className="block text-ink/60">{SITE.hours.days}</span>
              </Row>
              <Row icon={<Phone className="h-4.5 w-4.5" />} title="Call">
                <a href={SITE.phoneHref} className="font-semibold underline decoration-pendant decoration-2 underline-offset-4">
                  {SITE.phoneDisplay}
                </a>
                <span className="block text-ink/60">Dine-in · Kerbside pickup · No-contact delivery</span>
              </Row>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="ink-btn inline-flex items-center gap-2 rounded-full bg-pendant px-5 py-3 font-display text-sm font-bold"
              >
                <Navigation className="h-4 w-4" /> Get directions
              </a>
              <a
                href={SITE.phoneHref}
                className="ink-btn inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-display text-sm font-bold"
              >
                <Phone className="h-4 w-4" /> Call to book
              </a>
            </div>
          </motion.div>

          {/* map */}
          <motion.div
            initial={still ? false : { opacity: 0, y: 30, rotate: 2 }}
            animate={seen ? { opacity: 1, y: 0, rotate: 0.6 } : undefined}
            transition={{ type: "spring", stiffness: 160, damping: 20, delay: 0.1 }}
            className="halftone relative min-h-[360px] overflow-hidden rounded-[1.6rem] border-2 border-ink bg-[#DCEFF8] shadow-[6px_6px_0_#17130F] sm:min-h-[460px]"
          >
            {webgl && !still ? (
              seen && (
                <Suspense fallback={null}>
                  <MapScene compact={compact} cafeLabel={cafeLabel} />
                </Suspense>
              )
            ) : (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-3 p-8 text-center">
                <MapPin className="h-12 w-12 text-brick" />
                <p className="font-display text-xl font-bold">Near Kabutar Khana, Dadar West</p>
                <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="font-body underline underline-offset-4">
                  Open in Google Maps
                </a>
              </div>
            )}
            <span className="absolute bottom-4 left-4 -rotate-3 rounded-md border-2 border-ink bg-white px-2 py-0.5 font-hand text-lg leading-none">
              not to scale!
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
