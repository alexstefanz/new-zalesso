import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  { name: "LGBT Sundhed", location: "Aarhus, DK", image: "https://zalesso.ro/wp-content/uploads/2025/02/LGBT-Sunhed-768x359.png" },
  { name: "La Cimpoesu", location: "Iasi, RO", image: "https://zalesso.ro/wp-content/uploads/2025/02/La-Cimpoesu-768x359.png" },
  { name: "Prima Construct", location: "Iasi, RO", image: "https://zalesso.ro/wp-content/uploads/2025/02/Prima-Construct-1-768x359.png" },
  { name: "Top Steel Center", location: "Iasi, RO", image: "https://zalesso.ro/wp-content/uploads/2025/02/Top-Steel-Center-768x359.png" },
  { name: "Tazu Dance", location: "Iasi, RO", image: "https://zalesso.ro/wp-content/uploads/2025/02/Tazu-Dance-768x359.png" },
  { name: "O Mana Pentru Tine", location: "Iasi, RO", image: "https://zalesso.ro/wp-content/uploads/2025/02/O-mana-pentru-tine-768x359.png" },
  { name: "Reload Media", location: "Timisoara, RO", image: "https://zalesso.ro/wp-content/uploads/2025/02/Reload-Media-768x359.png" },
  { name: "Fire Stopping", location: "Iasi, RO", image: "https://zalesso.ro/wp-content/uploads/2025/02/Fire-Stopping-768x359.png" },
  { name: "Magnitude Dance", location: "Iasi, RO", image: "https://zalesso.ro/wp-content/uploads/2025/10/Magnitude-1-768x359.png" },
  { name: "One Star", location: "Iasi, RO", image: "https://zalesso.ro/wp-content/uploads/2025/10/one-star-768x359.png" },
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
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
