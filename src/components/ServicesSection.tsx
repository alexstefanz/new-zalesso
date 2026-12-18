import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Globe, Palette, Printer, Share2, Smartphone, Search, TrendingUp, Wrench } from "lucide-react";

const services = [
  { icon: Globe, title: "Custom Website Design and Development", ro: "Design și dezvoltare de site-uri personalizate" },
  { icon: Palette, title: "Graphic Design & Branding", ro: "Design grafic și branding" },
  { icon: Share2, title: "Social Media Designs", ro: "Grafică pentru social media" },
  { icon: Printer, title: "Printable materials", ro: "Materiale de print" },
  { icon: Smartphone, title: "Responsive and mobile-friendly design", ro: "Design responsive, adaptat pentru mobil" },
  { icon: Search, title: "SEO Audit", ro: "Audit SEO" },
  { icon: TrendingUp, title: "SEO optimization and performance enhancement", ro: "Optimizare SEO și îmbunătățirea performanței" },
  { icon: Wrench, title: "Troubleshooting and ongoing maintenance", ro: "Depanare și mentenanță continuă" },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { t } = useLang();

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 noise">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 md:mb-16 max-md:text-center"
        >
          {t("Other services I can ", "Alte servicii cu care ")}<span className="gradient-text">{t("help you with:", "te pot ajuta:")}</span>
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
                {t(service.title, service.ro)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
