import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GraduationCap } from "lucide-react";

const education = [
  {
    title: "Marketing",
    ro: "Marketing",
    institution: "Alexandru Ioan Cuza University",
    instRo: "Universitatea Alexandru Ioan Cuza",
    period: "2011 – 2014",
  },
  {
    title: "Web Development",
    ro: "Dezvoltare web",
    institution: "Informal School of IT",
    instRo: "Informal School of IT",
    period: "2016 – 2017",
  },
];

const EducationSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { t } = useLang();

  return (
    <section className="py-12 sm:py-16 md:py-20">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 md:mb-16 max-md:text-center"
        >
          <span className="gradient-text">{t("Education", "Educație")}</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="glass rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 group hover:-translate-y-1 transition-all duration-500"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl gradient-bg flex items-center justify-center mb-4 sm:mb-6">
                <GraduationCap size={18} className="sm:w-[22px] sm:h-[22px] text-primary-foreground" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">{t(edu.title, edu.ro)}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground mb-1">{t(edu.institution, edu.instRo)}</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground tracking-wider">{edu.period}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
