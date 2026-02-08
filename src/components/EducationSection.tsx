import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GraduationCap } from "lucide-react";

const education = [
  {
    title: "Marketing",
    institution: "Alexandru Ioan Cuza University",
    period: "2011 – 2014",
  },
  {
    title: "Web Development",
    institution: "Informal School of IT",
    period: "2016 – 2017",
  },
];

const EducationSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          <span className="gradient-text">Education</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="glass rounded-3xl p-8 group hover:-translate-y-1 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-2xl gradient-bg flex items-center justify-center mb-6">
                <GraduationCap size={22} className="text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">{edu.title}</h3>
              <p className="text-sm text-muted-foreground mb-1">{edu.institution}</p>
              <p className="text-xs text-muted-foreground tracking-wider">{edu.period}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
