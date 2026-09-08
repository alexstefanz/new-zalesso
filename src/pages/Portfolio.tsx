import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { projectsData } from "@/pages/ProjectPage";
import Footer from "@/components/Footer";

const Portfolio = () => {
  const canonical = "https://new-zalesso.lovable.app/portfolio";

  return (
    <div className="min-h-screen bg-background text-foreground noise">
      <Helmet>
        <title>Portfolio — Web & Graphic Design Projects | ZALESSO</title>
        <meta
          name="description"
          content="Explore selected web design, e-commerce and branding projects by Alexandru Ștefan Z. — websites built for clients across Romania, Denmark and the UK."
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Portfolio — Web & Graphic Design Projects | ZALESSO" />
        <meta
          property="og:description"
          content="Selected web design, e-commerce and branding projects by Alexandru Ștefan Z."
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} />
            Back home
          </Link>
        </div>
      </nav>

      <main>
        <section className="pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="inline-block text-[11px] tracking-[0.2em] uppercase text-muted-foreground border border-white/10 bg-white/5 rounded-full px-3 py-1 mb-6">
                Portfolio
              </p>
              <h1 className="text-4xl md:text-6xl font-bold mb-5">
                Selected <span className="gradient-text">Projects</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                A collection of websites, e-commerce stores and brand identities crafted for
                clients across Europe. Click any project to see the full case.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {projectsData.map((project, i) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: Math.min(i, 8) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    to={`/project/${project.slug}`}
                    className="block group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/5 hover:border-white/15 transition-colors"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-card">
                      <img
                        src={project.image}
                        alt={`${project.name} project preview`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/25 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 gradient-bg" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                      <p className="text-[10px] sm:text-xs text-muted-foreground tracking-widest uppercase mb-1">
                        {project.location}
                      </p>
                      <h2 className="text-lg sm:text-xl font-semibold">{project.name}</h2>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
