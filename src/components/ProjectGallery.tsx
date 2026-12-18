import { useCallback, useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export type GalleryShot = { src: string; alt: string; device?: "desktop" | "mobile" };

/** Purple → mint overlay with an expand icon, shown on hover/focus. */
const HoverOverlay = () => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
  >
    <span className="absolute inset-0 gradient-bg opacity-50" />
    <span className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
    <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-background/70 text-foreground ring-1 ring-white/30 backdrop-blur-sm scale-90 transition-transform duration-300 group-hover:scale-100">
      <Maximize2 size={20} />
    </span>
  </span>
);

const ProjectGallery = ({ gallery, name }: { gallery: GalleryShot[]; name: string }) => {
  const { t } = useLang();
  const desktopShots = gallery.filter((g) => g.device !== "mobile");
  const mobileShots = gallery.filter((g) => g.device === "mobile");
  const all = [...desktopShots, ...mobileShots];
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + all.length) % all.length)),
    [all.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close, step]);

  const current = open !== null ? all[open] : null;
  const isMobile = current?.device === "mobile";

  return (
    <section className="pb-20 md:pb-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
        {desktopShots.length > 0 && (
          <div>
            <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-6 max-md:text-center">{t("Desktop", "Desktop")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {desktopShots.map((g, i) => (
                <motion.figure
                  key={g.src}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: (i % 2) * 0.08 }}
                  className="rounded-2xl overflow-hidden border border-white/10 bg-card shadow-2xl"
                >
                  <div className="flex items-center gap-1.5 px-4 py-3 bg-white/5 border-b border-white/10" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    className="group relative block w-full aspect-video overflow-hidden cursor-zoom-in focus:outline-none"
                    aria-label={`${t("Expand", "Mărește")}: ${g.alt}`}
                  >
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <HoverOverlay />
                  </button>
                </motion.figure>
              ))}
            </div>
          </div>
        )}

        {mobileShots.length > 0 && (
          <div>
            <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-6 max-md:text-center">{t("Mobile", "Mobil")}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {mobileShots.map((g, i) => (
                <motion.figure
                  key={g.src}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="rounded-[1.75rem] p-1.5 bg-gradient-to-b from-white/15 to-white/5 border border-white/10 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(desktopShots.length + i)}
                    className="group relative block w-full aspect-[375/812] overflow-hidden rounded-[1.4rem] cursor-zoom-in focus:outline-none"
                    aria-label={`${t("Expand", "Mărește")}: ${g.alt}`}
                  >
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <HoverOverlay />
                  </button>
                </motion.figure>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-md p-4 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={`${name} — ${t("screenshots", "capturi de ecran")}`}
            onClick={close}
          >
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className={`max-h-[85vh] w-auto rounded-2xl border border-white/10 shadow-2xl object-contain ${
                isMobile ? "max-w-[min(92vw,420px)]" : "max-w-[92vw]"
              }`}
            />
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs md:text-sm text-muted-foreground text-center px-4 w-full max-w-xl">
              {current.alt} · {open! + 1}/{all.length}
            </p>
            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label={t("Close", "Închide")}
            >
              <X size={22} />
            </button>
            {all.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); step(-1); }}
                  className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:gradient-bg transition-colors"
                  aria-label={t("Previous image", "Imaginea anterioară")}
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); step(1); }}
                  className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:gradient-bg transition-colors"
                  aria-label={t("Next image", "Imaginea următoare")}
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectGallery;
