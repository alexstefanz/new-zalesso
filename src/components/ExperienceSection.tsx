import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const experiences = [
  {
    role: "Web Designer",
    company: "GoDaddy",
    period: "April 2017 – July 2020",
    description:
      "First contact with the Web Design world. Developed my code skills, learned about wordpress and duda mobile, improved my graphic design skills and UX/UI",
  },
  {
    role: "Graphic Designer / Video Editor",
    company: "Magnitude Dance",
    period: "February 2015 – Present",
    description:
      "Create social media content for a latino dance school: event and posts images, creating stories, editing videos and printable materials.",
  },
  {
    role: "Web Designer / E-commerce Specialist",
    company: "Advance Online",
    period: "July 2020 – Present",
    description:
      "Creating SEO optimised websites for different clients throughout London. Main tasks: design and develop websites using Elementor, create logos, maintenance and debug.",
  },
];

const ExperienceSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experience" className="py-12 sm:py-16 md:py-20 noise">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 md:mb-16"
        >
          My <span className="gradient-text">Experience</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/50 to-transparent" />

          <div className="space-y-8 sm:space-y-12 md:space-y-16">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col md:flex-row ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-start md:items-center gap-4 sm:gap-6 md:gap-8`}
              >
                {/* Dot */}
                <div className="absolute left-4 sm:left-6 md:left-1/2 w-2 h-2 sm:w-3 sm:h-3 rounded-full gradient-bg -translate-x-1/2 mt-2 md:mt-0 z-10 shadow-lg shadow-primary/30" />

                {/* Content */}
                <div className={`ml-10 sm:ml-16 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <div className="glass rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8">
                    <p className="text-[10px] sm:text-xs tracking-widest uppercase text-muted-foreground mb-1 sm:mb-2">
                      {exp.role}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 gradient-text">{exp.company}</h3>
                    <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed mb-3 sm:mb-4">
                      {exp.description}
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground tracking-wider">{exp.period}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
