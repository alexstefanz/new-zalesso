import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Globe, Palette, Video, Search, Wrench, Sparkles } from "lucide-react";

const services = [
  { icon: Globe, label: "Website design / E-Commerce" },
  { icon: Palette, label: "Graphic Design" },
  { icon: Video, label: "Video Editing" },
  { icon: Search, label: "SEO" },
  { icon: Wrench, label: "Website Maintenance" },
  { icon: Sparkles, label: "Branding" },
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 noise">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {/* Services column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8"
          >
            <h3 className="text-lg sm:text-xl font-semibold tracking-wide mb-6 sm:mb-8 gradient-text">
              How can I help?
            </h3>
            <div className="space-y-4 sm:space-y-5">
              {services.map((s) => (
                <div key={s.label} className="flex items-center gap-3 sm:gap-4 group cursor-pointer">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl gradient-bg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <s.icon size={16} className="sm:w-[18px] sm:h-[18px] text-primary-foreground" />
                  </div>
                  <span className="text-xs sm:text-sm text-secondary-foreground group-hover:text-foreground transition-colors">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* About column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-center"
          >
            <p className="text-xs text-muted-foreground tracking-widest uppercase mb-2">
              Alexandru Ștefan Z.
            </p>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight mb-4 sm:mb-6">
              Web & Graphic Designer{" "}
              <span className="text-muted-foreground">based in Iași, Romania</span>
            </h2>
            <p className="text-secondary-foreground leading-relaxed text-xs sm:text-sm">
              A web and graphic designer from Iasi currently collaborating with a UK Digital
              Marketing Agency. With over five years of experience specializing in Elementor and
              WordPress, I have successfully crafted more than 100 websites and numerous e-commerce
              shops.
            </p>
          </motion.div>

          {/* Photo column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl sm:rounded-3xl overflow-hidden relative group h-64 md:h-auto"
          >
            <div className="absolute inset-0 gradient-bg opacity-20 group-hover:opacity-30 transition-opacity duration-500 z-10" />
            <img
              src="https://zalesso.ro/wp-content/uploads/2025/02/image-black-yellow-641x1024.png"
              alt="Alexandru Ștefan Z."
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
