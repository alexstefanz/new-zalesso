import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

import fireStoppingImg from "@/assets/portfolio/fire_stopping.png";
import lacimpoesuImg from "@/assets/portfolio/lacimpoesu.png";
import lgbtSundhedImg from "@/assets/portfolio/lgbt_sundhed.png";
import awrImg from "@/assets/portfolio/awr.png";
import evansImg from "@/assets/portfolio/evans.png";
import topSteelImg from "@/assets/portfolio/top_steel.png";
import magnitudeImg from "@/assets/portfolio/magnitude.png";
import oManaImg from "@/assets/portfolio/o_mana_pentru_tine.png";
import oneStarImg from "@/assets/portfolio/one_star.png";
import primaImg from "@/assets/portfolio/prima.png";
import reloadImg from "@/assets/portfolio/reload.png";
import tazuDanceImg from "@/assets/portfolio/tazu_dance.png";

const projects = [
  { name: "LGBT Sundhed", location: "Aarhus, DK", image: lgbtSundhedImg },
  { name: "La Cimpoesu", location: "Iasi, RO", image: lacimpoesuImg },
  { name: "Fire Stopping", location: "Iasi, RO", image: fireStoppingImg },
  { name: "AWR Lease Services", location: "Timisoara, RO", image: awrImg },
  { name: "Evans Battlefield Tours", location: "UK", image: evansImg },
  { name: "Top Steel Center", location: "Iasi, RO", image: topSteelImg },
  { name: "Magnitude Dance", location: "Iasi, RO", image: magnitudeImg },
  { name: "O Mana Pentru Tine", location: "Iasi, RO", image: oManaImg },
  { name: "One Star", location: "Iasi, RO", image: oneStarImg },
  { name: "Prima Construct", location: "Iasi, RO", image: primaImg },
  { name: "Reload Media", location: "Timisoara, RO", image: reloadImg },
  { name: "Tazu Dance", location: "Iasi, RO", image: tazuDanceImg },
];

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="portfolio" className="py-24 md:py-32 noise">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
            >
              <div className="aspect-video overflow-hidden bg-card">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              {/* Gradient glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 gradient-bg" />
              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs text-muted-foreground tracking-widest uppercase mb-1">
                  {project.location}
                </p>
                <h3 className="text-xl font-semibold">{project.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <a
            href="https://www.zalesso.ro/portfolio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors border-b border-muted-foreground/30 hover:border-foreground/50 pb-1"
          >
            See Portfolio
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
