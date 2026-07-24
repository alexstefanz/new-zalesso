import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Plus, TrendingUp, ArrowUpRight } from "lucide-react";
import alexAsset from "@/assets/alex-circle-fade.png.asset.json";
import aboutPortraitAsset from "@/assets/about-portrait.png.asset.json";

const stats = [
  { value: "150+", label: "websites" },
  { value: "1400+", label: "graphic elements" },
  { value: "200+", label: "videos" },
  { value: "60+", label: "happy clients" },
];

const bullets = [
  "With 4+ years of experience, I specialize in creating intuitive, user-focused designs that solve real-world problems and deliver seamless digital experiences.",
  "I thrive on working closely with clients, blending creativity with strategy to bring their vision to life through thoughtful, impactful design solutions.",
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: isVisible ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 noise bg-background">
      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6"
      >
        {/* Left: About Me title + bullets */}
        <motion.div
          {...reveal(0)}
          className="lg:col-span-4 h-full"
        >
          <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-center gap-6 sm:gap-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              About Me
            </h2>
            {bullets.map((text, index) => (
              <div key={index} className="flex items-start gap-3 sm:gap-4">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full liquid-glass flex items-center justify-center shrink-0 mt-0.5">
                  <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" strokeWidth={2} />
                </div>
                <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Center: stats + main photo */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-4 sm:gap-6">
          <motion.div
            {...reveal(0.15)}
            className="h-full"
          >
            <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary-foreground" strokeWidth={1.5} />
                </div>
                <span className="text-xs sm:text-sm text-muted-foreground tracking-widest uppercase">
                  By the numbers
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
                      {stat.value}
                    </span>
                    <span className="text-xs sm:text-sm text-secondary-foreground mt-1">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            {...reveal(0.25)}
            className="h-full"
          >
            <div className="glass rounded-2xl sm:rounded-3xl overflow-hidden relative group h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
              <div className="absolute inset-0 gradient-bg opacity-20 group-hover:opacity-30 transition-opacity duration-500 z-10" />
              <img
                src={alexAsset.url}
                alt="Zorilă Alexandru Ștefan — Web & Graphic Designer"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>

        {/* Right: uploaded photo */}
        <motion.div
          {...reveal(0.35)}
          className="lg:col-span-3 h-full"
        >
          <div className="glass rounded-2xl sm:rounded-3xl overflow-hidden relative group h-full min-h-[360px] sm:min-h-[480px] lg:min-h-full">
            <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full liquid-glass flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
            <div className="absolute inset-0 gradient-bg opacity-20 group-hover:opacity-30 transition-opacity duration-500 z-10" />
            <img
              src={aboutPortraitAsset.url}
              alt="Zorilă Alexandru Ștefan — portrait"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
