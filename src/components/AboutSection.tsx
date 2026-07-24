import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Plus, TrendingUp } from "lucide-react";

const stats = [
  { value: "150+", label: "websites" },
  { value: "1400+", label: "graphic elements" },
  { value: "200+", label: "videos" },
  { value: "60+", label: "happy clients" },
];

const bullets = [
  "With years of experience, I specialize in creating intuitive, user-focused designs that solve real-world problems and deliver seamless digital experiences.",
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

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 noise bg-background">
      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6"
      >
        {/* Left: About Me title + intro copy + CTA */}
        <motion.div
          {...reveal(0)}
          className="lg:col-span-4 h-full"
        >
          <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-start gap-6 sm:gap-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              About Me
            </h2>
            <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
              I'm specialize in turning complex problems into elegant solutions. My approach blends creativity with strategic thinking to deliver designs that not only look great but work seamlessly. Ready to start your next project?
            </p>
            <button
              onClick={scrollToContact}
              className="self-start btn-glow rounded-full px-6 py-3 text-sm sm:text-base font-medium text-white transition-transform duration-300 hover:scale-[1.03]"
            >
              Book a consultation
            </button>
          </div>
        </motion.div>

        {/* Center: stats */}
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
                  Personal stats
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
        </div>

        {/* Right: experience bullets */}
        <motion.div
          {...reveal(0.35)}
          className="lg:col-span-3 h-full"
        >
          <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-start gap-6 sm:gap-8">
            <h3 className="text-2xl sm:text-3xl font-bold gradient-text">
              9+ years of experience
            </h3>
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
      </div>
    </section>
  );
};

export default AboutSection;
