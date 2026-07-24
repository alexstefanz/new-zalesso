import { motion } from "framer-motion";
import { Globe, ShoppingBag, Palette, Film, Zap, Code2, LucideIcon } from "lucide-react";
import alexAsset from "@/assets/alex-circle.png.asset.json";

type Skill = {
  icon: LucideIcon;
  label: string;
  // Position around the portrait (percent relative to portrait container)
  pos: { top?: string; bottom?: string; left?: string; right?: string };
  floatDelay: number;
};

const skills: Skill[] = [
  { icon: Globe,        label: "Website Design",           pos: { top: "4%",   left: "-14%" }, floatDelay: 0 },
  { icon: Palette,      label: "Graphic Design",           pos: { top: "38%",  left: "-22%" }, floatDelay: 0.4 },
  { icon: Film,         label: "Video Editing",            pos: { bottom: "6%",left: "-10%" }, floatDelay: 0.8 },
  { icon: ShoppingBag,  label: "E-Commerce",               pos: { top: "6%",   right: "-14%" }, floatDelay: 0.2 },
  { icon: Zap,          label: "Performance Optimisation", pos: { top: "42%",  right: "-24%" }, floatDelay: 0.6 },
  { icon: Code2,        label: "Vibe Coding",              pos: { bottom: "4%",right: "-10%" }, floatDelay: 1.0 },
];

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise pt-24 pb-16 sm:pt-28">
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

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Portrait + orbiting icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative mx-auto w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[420px] lg:h-[420px]"
          >
            {/* Portrait */}
            <img
              src={alexAsset.url}
              alt="Alex Ștefan Z. — Web & Graphic Designer"
              className="w-full h-full object-contain relative z-10"
              style={{
                filter: "drop-shadow(0 20px 60px hsl(142 64% 51% / 0.25)) drop-shadow(0 -10px 60px hsl(270 76% 34% / 0.2))",
              }}
            />

            {/* Skill icons — hidden on very small screens, shown as grid below on mobile */}
            <div className="hidden sm:block">
              {skills.map(({ icon: Icon, label, pos, floatDelay }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -6, 0],
                  }}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.5 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
                    scale:   { duration: 0.6, delay: 0.5 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
                    y:       { duration: 4, delay: floatDelay, repeat: Infinity, ease: "easeInOut" },
                  }}
                  style={pos}
                  className="absolute z-20 flex flex-col items-center gap-1.5 group cursor-default"
                >
                  <div className="liquid-glass w-14 h-14 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_hsl(142_64%_51%/0.35)]">
                    <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-foreground" strokeWidth={1.5} />
                  </div>
                  <span className="text-[10px] lg:text-[11px] tracking-wider uppercase text-muted-foreground whitespace-nowrap">
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Mobile skills grid */}
          <div className="sm:hidden -mt-4 grid grid-cols-3 gap-3">
            {skills.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.06 }}
                className="liquid-glass rounded-xl p-3 flex flex-col items-center gap-1.5 text-center"
              >
                <Icon className="w-5 h-5 text-foreground" strokeWidth={1.5} />
                <span className="text-[9px] tracking-wider uppercase text-muted-foreground leading-tight">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Right text column */}
          <div className="text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight gradient-text-animated mb-4 sm:mb-6"
            >
              Alex Ștefan Z.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-sm sm:text-base lg:text-lg text-muted-foreground tracking-[0.25em] uppercase mb-8 sm:mb-10 leading-relaxed"
            >
              Web &amp; Graphic Designer
              <br />
              based in Iași, Romania
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              href="#contact"
              className="inline-block btn-glow text-foreground font-semibold px-7 sm:px-8 py-3.5 sm:py-4 tracking-wider uppercase text-xs sm:text-sm"
            >
              Get a Free Consultation
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
