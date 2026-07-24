import { motion } from "framer-motion";
import { Globe, ShoppingBag, Palette, Film, Zap, Code2, LucideIcon } from "lucide-react";
import alexAsset from "@/assets/alex-circle-fade.png.asset.json";

type SkillDef = {
  icon: LucideIcon;
  label: string;
  side: "left" | "right";
  top: string;
};

const skillDefs: SkillDef[] = [
  // Left side (top → bottom)
  { icon: Globe, label: "Website Design", side: "left", top: "25%" },
  { icon: ShoppingBag, label: "E-Commerce", side: "left", top: "50%" },
  { icon: Palette, label: "Graphic Design", side: "left", top: "75%" },
  // Right side (top → bottom)
  { icon: Zap, label: "Performance Optimisation", side: "right", top: "25%" },
  { icon: Film, label: "Video Editing", side: "right", top: "50%" },
  { icon: Code2, label: "Vibe Coding", side: "right", top: "75%" },
];

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[720px] flex flex-col items-center overflow-hidden noise pt-24 sm:pt-28">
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

      <div className="relative z-10 flex flex-col items-center justify-end w-full h-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Portrait + flanking icons */}
        <div className="flex-1 flex items-end justify-center w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative w-[min(70vh,52vw)] max-w-[720px] aspect-[1274/1517]"
          >
            {/* Inner wrapper shifted down to clear the fixed navbar */}
            <div className="absolute inset-0 translate-y-[220px]">
              {/* Portrait */}
              <img
                src={alexAsset.url}
                alt="Alex Ștefan Z. — Web & Graphic Designer"
                className="w-full h-full object-cover relative z-10"
                style={{
                  filter: "drop-shadow(0 20px 60px hsl(142 64% 51% / 0.25)) drop-shadow(0 -10px 60px hsl(270 76% 34% / 0.2))",
                }}
              />

              {/* Desktop skill icons — left and right sides */}
              <div className="hidden sm:block">
                {skillDefs.map(({ icon: Icon, label, side, top }) => {
                  const position = side === "left" ? { left: "-8%" } : { right: "-8%" };
                  return (
                    <div
                      key={label}
                      style={{ top, ...position }}
                      className="absolute z-30 flex flex-col items-center gap-1.5 group cursor-default"
                    >
                      <div className="liquid-glass w-12 h-12 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_hsl(142_64%_51%/0.35)]">
                        <Icon className="w-4 h-4 lg:w-6 lg:h-6 text-foreground" strokeWidth={1.5} />
                      </div>
                      <span className="text-[9px] lg:text-[11px] tracking-wider uppercase text-muted-foreground text-center leading-tight max-w-[80px] lg:max-w-[90px]">
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile skills grid */}
        <div className="sm:hidden -mt-2 grid grid-cols-3 gap-3 pt-4">
          {skillDefs.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="liquid-glass rounded-xl p-3 flex flex-col items-center gap-1.5 text-center"
            >
              <Icon className="w-5 h-5 text-foreground" strokeWidth={1.5} />
              <span className="text-[9px] tracking-wider uppercase text-muted-foreground leading-tight">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom text + CTA */}
        <div className="relative z-20 w-full text-center pb-10 sm:pb-12 pt-6 sm:pt-8 bg-gradient-to-t from-background via-background/90 to-background/60 rounded-t-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-semibold tracking-tight gradient-text-animated mb-2 sm:mb-3 whitespace-nowrap"
          >
            Alex Ștefan Z.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-xs sm:text-sm lg:text-sm xl:text-base text-muted-foreground tracking-normal uppercase mb-5 sm:mb-6 leading-relaxed whitespace-nowrap"
          >
            Web &amp; Graphic Designer based in Iași, Romania
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            href="#contact"
            className="inline-flex items-center justify-center btn-glow text-foreground font-semibold px-5 py-2.5 tracking-wider uppercase text-xs"
          >
            Get a Free Consultation
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
