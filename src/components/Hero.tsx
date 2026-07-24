import { motion } from "framer-motion";
import { Globe, ShoppingBag, Palette, Film, Zap, Code2, LucideIcon } from "lucide-react";
import alexAsset from "@/assets/alex-circle.png.asset.json";


type SkillDef = {
  icon: LucideIcon;
  label: string;
  angle: number; // degrees, 180 = far left, 90 = top, 270 = bottom
  floatDelay: number;
};

const skillDefs: SkillDef[] = [
  { icon: Globe,        label: "Website Design",           angle: 248, floatDelay: 0 },
  { icon: ShoppingBag,  label: "E-Commerce",               angle: 224, floatDelay: 0.2 },
  { icon: Palette,      label: "Graphic Design",           angle: 200, floatDelay: 0.4 },
  { icon: Zap,          label: "Performance Optimisation", angle: 176, floatDelay: 0.6 },
  { icon: Film,         label: "Video Editing",            angle: 152, floatDelay: 0.8 },
  { icon: Code2,        label: "Vibe Coding",              angle: 128, floatDelay: 1.0 },
];

// The gradient circle behind the portrait is centered at the image middle and
// spans roughly the image width (portrait is taller than wide, so it is
// letterboxed in the square container). R = 48% keeps the icon tiles just
// outside the visible purple/green ring without overlapping the subject.
const CENTER_X = 50;
const CENTER_Y = 50;
const RADIUS_PCT = 48;

const skills = skillDefs.map((s) => {
  const rad = (s.angle * Math.PI) / 180;
  const left = CENTER_X + Math.cos(rad) * RADIUS_PCT;
  const top = CENTER_Y + Math.sin(rad) * RADIUS_PCT;
  return { ...s, left, top };
});


const Hero = () => {
  return (
    <section className="relative h-screen min-h-[720px] flex items-center justify-center overflow-hidden noise">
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

      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[2.5fr_1fr] gap-12 lg:gap-20 items-end">
          {/* Portrait + orbiting icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative mx-auto lg:mx-0 aspect-square w-[min(92vh,90vw)] sm:w-[min(94vh,64vw)] lg:w-full -mb-[6vh]"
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

            {/* Skill icons — semicircle to the left of the portrait */}
            <div className="hidden sm:block">
              {skills.map(({ icon: Icon, label, left, top, floatDelay }, i) => (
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
                  style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}
                  className="absolute z-20 flex flex-col items-center gap-1.5 group cursor-default"
                >
                  <div className="liquid-glass w-12 h-12 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_hsl(142_64%_51%/0.35)]">
                    <Icon className="w-4 h-4 lg:w-6 lg:h-6 text-foreground" strokeWidth={1.5} />
                  </div>
                  <span className="text-[9px] lg:text-[11px] tracking-wider uppercase text-muted-foreground text-center leading-tight max-w-[90px]">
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
          <div className="self-stretch flex flex-col justify-center text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl 2xl:text-5xl font-semibold tracking-tight gradient-text-animated mb-3 sm:mb-4 whitespace-nowrap"
            >
              Alex Ștefan Z.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-xs sm:text-sm lg:text-sm xl:text-base 2xl:text-lg text-muted-foreground tracking-normal uppercase mb-6 sm:mb-8 leading-relaxed"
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
              className="inline-flex items-center justify-center self-center lg:self-start btn-glow text-foreground font-semibold px-5 py-2.5 tracking-wider uppercase text-xs"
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
