import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Plus, ArrowUpRight, TrendingUp } from "lucide-react";
import alexAsset from "@/assets/alex-circle-fade.png.asset.json";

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
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-2 gap-4 sm:gap-6"
      >
        {/* Left: About Me text */}
        <motion.div
          {...reveal(0)}
          className="lg:col-span-4 lg:row-span-2 h-full"
        >
          <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-start gap-6 sm:gap-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight gradient-text-animated">
              About Me
            </h2>
            <div className="flex flex-col gap-4 sm:gap-5">
              <p className="text-xs text-muted-foreground tracking-widest uppercase">
                Alexandru Ștefan Z.
              </p>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
                Web & Graphic Designer{" "}
                <span className="text-muted-foreground">based in Iași, Romania</span>
              </h3>
              <p className="text-secondary-foreground leading-relaxed text-xs sm:text-sm">
                A web and graphic designer from Iasi currently collaborating with a UK Digital
                Marketing Agency. With over five years of experience specializing in Elementor and
                WordPress, I have successfully crafted more than 100 websites and numerous e-commerce
                shops.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Center: stats */}
        <motion.div
          {...reveal(0.15)}
          className="lg:col-span-5 h-full"
        >
          <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between">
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

        {/* Right: small photo */}
        <motion.div
          {...reveal(0.3)}
          className="lg:col-span-3 h-full"
        >
          <div className="glass rounded-2xl sm:rounded-3xl overflow-hidden relative group h-full aspect-square lg:aspect-auto">
            <div className="absolute inset-0 gradient-bg opacity-20 group-hover:opacity-30 transition-opacity duration-500 z-10" />
            <img
              src="https://zalesso.ro/wp-content/uploads/2025/02/image-black-yellow-641x1024.png"
              alt="Alexandru Ștefan Z."
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
            <div className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full liquid-glass flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-white" strokeWidth={1.5} />
            </div>
          </div>
        </motion.div>

        {/* Center: main photo */}
        <motion.div
          {...reveal(0.25)}
          className="lg:col-span-5 lg:col-start-5 h-full"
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

        {/* Right: bullets */}
        <motion.div
          {...reveal(0.4)}
          className="lg:col-span-3 lg:col-start-10 h-full"
        >
          <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-center gap-4 sm:gap-6">
            {bullets.map((text, index) => (
              <div key={index} className="flex items-start gap-3 sm:gap-4">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full liquid-glass flex items-center justify-center shrink-0 mt-0.5">
                  <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" strokeWidth={2} />
                </div>
                <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
