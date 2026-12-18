import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const experiences = [
  {
    role: "Web Designer / E-commerce Specialist",
    roleRo: "Web designer / specialist e-commerce",
    company: "Advance Online",
    location: "Remote",
    locationRo: "Remote",
    period: "July 2020 – Present",
    periodRo: "Iulie 2020 – prezent",
    description:
      "Creating SEO optimised websites for different clients throughout London. Main tasks: design and develop websites using Elementor, create logos, maintenance and debug.",
    descriptionRo:
      "Creez site-uri optimizate SEO pentru diverși clienți din Londra. Sarcini principale: design și dezvoltare de site-uri în Elementor, creare de logo-uri, mentenanță și depanare.",
    tags: ["WordPress WooCommerce", "Responsiveness", "Quality Check", "Branding", "Debugging", "Maintenance"],
    tagsRo: ["WordPress WooCommerce", "Responsive", "Control calitate", "Branding", "Depanare", "Mentenanță"],
  },
  {
    role: "Graphic Designer / Video Editor",
    roleRo: "Graphic designer / editor video",
    company: "Magnitude Dance",
    location: "Remote",
    locationRo: "Remote",
    period: "February 2015 – Present",
    periodRo: "Februarie 2015 – prezent",
    description:
      "Create social media content for a latino dance school: event and posts images, creating stories, editing videos and printable materials.",
    descriptionRo:
      "Creez conținut pentru social media pentru o școală de dans latino: grafice pentru evenimente și postări, story-uri, montaj video și materiale de print.",
    tags: ["Graphic Design", "Video Editing", "Social Media", "Being Part of the Community"],
    tagsRo: ["Design grafic", "Editare video", "Social media", "Parte din comunitate"],
  },
  {
    role: "Web Designer",
    roleRo: "Web designer",
    company: "GoDaddy",
    location: "Onsite",
    locationRo: "La birou",
    period: "April 2017 – July 2020",
    periodRo: "Aprilie 2017 – iulie 2020",
    description:
      "First contact with the Web Design world. Developed my code skills, learned about wordpress and duda mobile, improved my graphic design skills and UX/UI.",
    descriptionRo:
      "Primul contact cu lumea web designului. Mi-am dezvoltat abilitățile de programare, am învățat WordPress și Duda Mobile și mi-am îmbunătățit designul grafic și UI/UX.",
    tags: ["Web design basics", "HTML", "CSS", "JavaScript", "Responsiveness", "Quality Check", "Maintenance"],
    tagsRo: ["Bazele web designului", "HTML", "CSS", "JavaScript", "Responsive", "Control calitate", "Mentenanță"],
  },
];

const ExperienceSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { t } = useLang();

  return (
    <section id="experience" className="py-12 sm:py-16 md:py-20 noise">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 sm:mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-md:text-center"
          >
            <div className="inline-flex items-center gap-2 mb-5 sm:mb-6 px-3 py-1 rounded-full border border-white/10 bg-card/40">
              <span className="w-1.5 h-1.5 rounded-full gradient-bg" />
              <span className="text-xs tracking-widest uppercase text-muted-foreground">
                {t("Experiences", "Experiență")}
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
              {t("Explore My Design", "Parcursul meu")}{" "}
              <span className="gradient-text">{t("Journey", "în design")}</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col justify-end lg:pt-4 max-md:items-center max-md:text-center"
          >
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
              {t(
                "Over the past 9+ years, I've had the opportunity to work on a wide range of design projects, collaborating with diverse teams and clients to bring creative visions to life.",
                "În ultimii 9+ ani am avut ocazia să lucrez la o gamă largă de proiecte de design, colaborând cu echipe și clienți diverși ca să le transform ideile în realitate."
              )}
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-foreground underline underline-offset-4 decoration-white/30 hover:decoration-foreground transition-colors w-fit max-md:w-full max-md:justify-center max-md:no-underline max-md:rounded-full max-md:border max-md:border-white/15 max-md:bg-white/5 max-md:py-3"
            >
              {t("Book A Call", "Programează un apel")}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Rows */}
        <div className="border-t border-white/10">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center py-7 sm:py-9 md:py-10 border-b border-white/10"
            >
              {/* Company + date */}
              <div className="md:col-span-4">
                <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full border border-white/10 bg-card/40">
                  <span className="w-1.5 h-1.5 rounded-full gradient-bg" />
                  <span className="text-xs tracking-widest uppercase text-muted-foreground">
                    {t(exp.location, exp.locationRo)}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  {exp.company}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-1 h-1 rounded-full bg-muted-foreground/70" />
                  {t(exp.period, exp.periodRo)}
                </p>
              </div>

              {/* Role / description */}
              <div className="md:col-span-5">
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  <span className="text-foreground/90">{t(exp.role, exp.roleRo)}.</span>{" "}
                  {t(exp.description, exp.descriptionRo)}
                </p>
              </div>

              {/* Tags */}
              <div className="md:col-span-3 flex flex-wrap gap-2 md:justify-end">
                {t(exp.tags, exp.tagsRo).map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm border border-white/10 bg-card/40 text-foreground/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
