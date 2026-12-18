import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { Globe, ShoppingBag, Palette, Film, Zap, Sparkles, Search, LayoutDashboard, LucideIcon } from "lucide-react";
import alexAsset from "@/assets/alex-circle-fade.png.asset.json";

type SkillDef = {
  icon: LucideIcon;
  label: string;
  ro: string;
  side: "left" | "right";
  top: string;
  offset: string;
};

const skillDefs: SkillDef[] = [
  { icon: Globe, label: "Website Design", ro: "Design web", side: "left", top: "27%", offset: "-1%" },
  { icon: LayoutDashboard, label: "UI/UX Design", ro: "Design UI/UX", side: "left", top: "4.5%", offset: "17.5%" },
  { icon: ShoppingBag, label: "E-Commerce", ro: "Magazine online", side: "left", top: "47%", offset: "-7%" },
  { icon: Palette, label: "Graphic Design", ro: "Design grafic", side: "left", top: "65%", offset: "1%" },
  { icon: Search, label: "SEO", ro: "SEO", side: "right", top: "4.5%", offset: "17.5%" },
  { icon: Zap, label: "Performance Optimisation", ro: "Optimizare performanță", side: "right", top: "27%", offset: "-1%" },
  { icon: Film, label: "Video Editing", ro: "Editare video", side: "right", top: "47%", offset: "-7%" },
  { icon: Sparkles, label: "AI & Automation", ro: "AI și automatizări", side: "right", top: "65%", offset: "1%" },
];

const Hero = () => {
  const { t } = useLang();
  const skills = skillDefs.map((s) => ({ ...s, label: t(s.label, s.ro) }));
  return (
    <section className="relative min-h-[100svh] sm:h-screen sm:min-h-[720px] flex flex-col items-center overflow-hidden noise noise-hero pt-[88px] sm:pt-28">
      {/* Animated beam blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] rounded-full animate-beam-1"
          style={{
            background: "radial-gradient(circle, hsl(142 64% 51% / 0.28), hsl(270 76% 34% / 0.12), transparent 70%)",
            filter: "blur(120px)",
            top: "10%",
            left: "15%",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] rounded-full animate-beam-2"
          style={{
            background: "radial-gradient(circle, hsl(270 76% 34% / 0.28), hsl(142 64% 51% / 0.1), transparent 70%)",
            filter: "blur(120px)",
            top: "20%",
            right: "10%",
          }}
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-end w-full h-full mx-auto px-4 sm:px-6 lg:px-12">
        {/* Name above the portrait (tablets, portrait and landscape) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:block xl:hidden [@media(min-width:1280px)_and_(max-height:860px)]:!block text-center pb-2"
        >
          <p className="text-[34px] lg:text-[44px] font-semibold tracking-tight gradient-text-animated leading-none">
            Zorilă Alexandru Ștefan
          </p>
          <p className="mt-3 text-xs lg:text-sm text-muted-foreground tracking-normal uppercase">
            {t("Websites, E-commerce & AI Automations for Small Businesses · Iași, Romania", "Site-uri, magazine online și automatizări AI pentru afaceri mici · Iași, România")}
          </p>
        </motion.div>

        {/* Portrait + flanking icons */}
        <div className="flex-1 flex items-end justify-center w-full sm:translate-y-[46px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative w-[min(88vw,52vh)] sm:w-[min(62vh,80vw)] xl:w-[min(78vh,54vw)] [@media(min-width:1280px)_and_(max-height:860px)]:!w-[min(63vh,54vw)] max-w-[820px] aspect-[1274/1481]"
          >
            <img
              src={`https://new-zalesso.lovable.app${alexAsset.url}`}
              alt={t("Zorilă Alexandru Ștefan — Websites, E-commerce & AI Automations", "Zorilă Alexandru Ștefan — site-uri, magazine online și automatizări AI")}
              className="w-full h-full object-contain relative z-10"
              style={{
                filter: "drop-shadow(0 20px 60px hsl(142 64% 51% / 0.25)) drop-shadow(0 -10px 60px hsl(270 76% 34% / 0.2))",
              }}
            />

            {/* Desktop skill icons — hugging the circle */}
            <div className="hidden sm:block">
              {skills.map(({ icon: Icon, label, side, top, offset }, index) => {
                const position = side === "left" ? { left: offset } : { right: offset };
                const delay = 0.4 + index * 0.1;
                return (
                  <motion.div
                    key={label}
                    style={{ top, ...position, transform: "translateY(-50%)" }}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                    transition={{
                      opacity: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
                      y: { duration: 3.5 + index * 0.2, repeat: Infinity, ease: "easeInOut", delay: delay + 0.3 },
                    }}
                    className="absolute z-30 flex flex-col items-center gap-1.5 group cursor-default"
                  >
                    <div className="liquid-glass w-12 h-12 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_hsl(142_64%_51%/0.35)]">
                      <Icon className="w-4 h-4 lg:w-6 lg:h-6 text-foreground" strokeWidth={1.5} />
                    </div>
                    <span className="text-[9px] lg:text-[11px] tracking-wider uppercase text-white text-center leading-tight max-w-[80px] lg:max-w-[90px]">
                      {label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Mobile skills grid + name */}
        <div className="sm:hidden w-full">
          <div className="text-center pb-3">
            <p className="text-[30px] min-[380px]:text-[32px] leading-tight font-semibold tracking-tight gradient-text-animated">
              Zorilă Alexandru Ștefan
            </p>
            <p className="text-[12px] tracking-wide uppercase text-muted-foreground mt-1.5">
              {t("Websites, E-commerce & AI Automations for Small Businesses · Iași, Romania", "Site-uri, magazine online și automatizări AI pentru afaceri mici · Iași, România")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-2 pb-5">
            {skills.map(({ icon: Icon, label }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="liquid-glass rounded-xl px-3 py-3.5 flex items-center gap-3 text-left"
              >
                <span className="shrink-0 w-10 h-10 rounded-lg bg-foreground/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-foreground" strokeWidth={1.75} />
                </span>
                <span className="text-[12px] font-medium tracking-wide uppercase text-white leading-snug">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom-right name + subtitle (desktop) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute z-20 right-6 lg:right-12 bottom-5 lg:bottom-6 text-right sr-only xl:not-sr-only xl:absolute [@media(min-width:1280px)_and_(max-height:860px)]:!sr-only"
      >
        <h1 className="text-[42px] xl:text-[50px] font-semibold tracking-tight gradient-text-animated leading-none">
          Zorilă Alexandru Ștefan
        </h1>
        <p className="mt-3 text-xs lg:text-sm text-muted-foreground tracking-normal uppercase">
          {t("Websites, E-commerce & AI Automations for Small Businesses", "Site-uri, magazine online și automatizări AI pentru afaceri mici")}<br />{t("Iași, Romania", "Iași, România")}
        </p>
      </motion.div>
    </section>
  );
};

export default Hero;
