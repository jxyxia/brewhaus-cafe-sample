import { useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/data/gallery";

/** Full-screen viewer: arrow keys, swipe, Escape to close. */
export default function PhotoViewer({
  photos,
  index,
  onChange,
}: {
  photos: Photo[];
  index: number | null;
  onChange: (i: number | null) => void;
}) {
  const still = useReducedMotion() ?? false;
  const open = index !== null;
  const go = (d: number) => index !== null && onChange((index + d + photos.length) % photos.length);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const photo = index !== null ? photos[index] : null;

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onChange(null)}>
      <AnimatePresence>
        {open && photo && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="halftone fixed inset-0 z-[70] bg-mural/95"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            </Dialog.Overlay>
            <Dialog.Content
              forceMount
              className="fixed inset-0 z-[71] flex flex-col items-center justify-center p-4 outline-none sm:p-10"
              aria-describedby={undefined}
            >
              <Dialog.Title className="sr-only">{photo.caption}</Dialog.Title>
              <Dialog.Close
                aria-label="Close photo"
                className="ink-btn absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white sm:right-8 sm:top-8"
              >
                <X className="h-5 w-5" />
              </Dialog.Close>

              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={photo.src}
                  initial={still ? false : { opacity: 0, rotate: -6, scale: 0.85, y: 30 }}
                  animate={{ opacity: 1, rotate: -1.5, scale: 1, y: 0 }}
                  exit={{ opacity: 0, rotate: 6, scale: 0.9, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  drag={still ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70) go(1);
                    else if (info.offset.x > 70) go(-1);
                  }}
                  className="max-w-[min(92vw,640px)] cursor-grab bg-white p-3 pb-3 shadow-[8px_10px_0_#17130F] active:cursor-grabbing sm:p-4"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    draggable={false}
                    className="max-h-[66svh] w-full select-none object-contain"
                  />
                  <figcaption className="mt-2 flex items-baseline justify-between gap-4 px-1">
                    <span className="font-hand text-2xl text-ink sm:text-3xl">{photo.caption}</span>
                    <span className="font-display text-xs font-bold text-ink/50">
                      {index! + 1} / {photos.length}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                  className="ink-btn grid h-12 w-12 place-items-center rounded-full bg-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next photo"
                  className="ink-btn grid h-12 w-12 place-items-center rounded-full bg-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
