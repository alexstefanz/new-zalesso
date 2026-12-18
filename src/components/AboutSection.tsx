import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { TrendingUp } from "lucide-react";

const stats = [
  { value: "150+", label: "websites", ro: "site-uri" },
  { value: "1400+", label: "graphic elements", ro: "elemente grafice" },
  { value: "200+", label: "videos", ro: "videoclipuri" },
  { value: "60+", label: "happy clients", ro: "clienți mulțumiți" },
];

const bullets = [
  {
    en: "Over the years, I've delivered hundreds of projects across web design, e-commerce, branding, and video — each one crafted to help brands stand out and perform.",
    ro: "De-a lungul anilor am livrat sute de proiecte de web design, e-commerce, branding și video — fiecare gândit să ajute brandurile să iasă în evidență și să aibă rezultate.",
  },
  {
    en: "From launching modern websites and online stores to designing graphic assets and optimizing performance, my work focuses on real results and lasting impact for every client.",
    ro: "De la lansarea de site-uri moderne și magazine online până la materiale grafice și optimizarea performanței, munca mea urmărește rezultate reale și un impact de durată pentru fiecare client.",
  },
];


const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { t } = useLang();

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
          <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-start gap-6 sm:gap-8 max-md:text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              {t("About Me", "Despre mine")}
            </h2>
            <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
              {t(
                "Hi, I'm Alex — a Web & Graphic Designer based in Iași, Romania. I help brands and businesses grow through thoughtful websites, e-commerce stores, and visual identities that turn ideas into real, measurable results.",
                "Salut, sunt Alex — web și graphic designer din Iași. Ajut brandurile și afacerile să crească prin site-uri, magazine online și identități vizuale gândite atent, care transformă ideile în rezultate reale, măsurabile."
              )}
            </p>
            <button
              onClick={scrollToContact}
              className="self-start max-md:self-stretch max-md:w-full btn-glow rounded-full px-6 py-3 text-sm sm:text-base font-medium text-white transition-transform duration-300 hover:scale-[1.03]"
            >
              {t("Book a consultation", "Programează o consultație")}
            </button>
          </div>
        </motion.div>

        {/* Center: stats */}
        <div className="lg:col-span-4 grid grid-cols-1 gap-4 sm:gap-6">
          <motion.div
            {...reveal(0.15)}
            className="h-full"
          >
            <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between gap-6">
              <div className="flex items-center gap-3 max-md:justify-center">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary-foreground" strokeWidth={1.5} />
                </div>
                <span className="text-xs sm:text-sm text-muted-foreground tracking-widest uppercase">
                  {t("Personal stats", "Statistici")}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col max-md:items-center max-md:text-center">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
                      {stat.value}
                    </span>
                    <span className="text-xs sm:text-sm text-secondary-foreground mt-1">
                      {t(stat.label, stat.ro)}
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
          className="lg:col-span-4 h-full"
        >
          <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-start gap-6 sm:gap-8 max-md:text-center">
            <h3 className="text-2xl sm:text-3xl font-bold gradient-text">
              {t("9+ years of experience", "9+ ani de experiență")}
            </h3>
            {bullets.map((b) => t(b.en, b.ro)).map((text, index) => (
              <p
                key={index}
                className="text-sm sm:text-base text-secondary-foreground leading-relaxed"
              >
                {text}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
