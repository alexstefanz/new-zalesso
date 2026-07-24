import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Globe, Palette, Share2, ShoppingCart, Smartphone, Search, TrendingUp, Wrench } from "lucide-react";

const services = [
  { icon: Globe, title: "Custom Website Design and Development" },
  { icon: Palette, title: "Graphic Design & Branding" },
  { icon: Share2, title: "Social Media Designs" },
  { icon: ShoppingCart, title: "E-commerce site creation and optimization" },
  { icon: Smartphone, title: "Responsive and mobile-friendly design" },
  { icon: Search, title: "SEO Audit" },
  { icon: TrendingUp, title: "SEO optimization and performance enhancement" },
  { icon: Wrench, title: "Troubleshooting and ongoing maintenance" },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 noise">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 md:mb-16"
        >
          Other services I can <span className="gradient-text">help you with:</span>
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 group hover:-translate-y-2 transition-all duration-500 cursor-pointer"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl gradient-bg flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-500">
                <service.icon size={18} className="sm:w-5 sm:h-5 md:w-6 md:h-6 text-foreground" />
              </div>
              <p className="text-xs sm:text-sm font-medium leading-relaxed text-secondary-foreground group-hover:text-foreground transition-colors">
                {service.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
