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
    <section id="services" className="py-24 md:py-32 noise">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          How can I <span className="gradient-text">help you with?</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-8 group hover:-translate-y-2 transition-all duration-500 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-500">
                <service.icon size={24} className="text-primary-foreground" />
              </div>
              <p className="text-sm font-medium leading-relaxed text-secondary-foreground group-hover:text-foreground transition-colors">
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
