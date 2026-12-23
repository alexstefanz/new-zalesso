import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useProjects } from "@/pages/ProjectPage";
import { useLang } from "@/lib/i18n";
import Footer from "@/components/Footer";

const Portfolio = () => {
  const { t, to } = useLang();
  const projectsData = useProjects();
  const canonical = `https://zalesso.ro${to("/portfolio")}`;
  const title = t("Portfolio — Web & Graphic Design Projects | ZALESSO", "Portofoliu — proiecte de web și graphic design | ZALESSO");

  return (
    <div className="min-h-screen bg-background text-foreground noise">
      <Helmet>
        <title>{title}</title>
        <meta
          name="description"
          content={t("Explore selected web design, e-commerce and branding projects by Alexandru Ștefan Z. — websites built for clients across Romania, Denmark and the UK.", "Proiecte selectate de web design, e-commerce și branding realizate de Alexandru Ștefan Z. — site-uri pentru clienți din România, Danemarca și Marea Britanie.")}
        />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta
          property="og:description"
          content={t("Selected web design, e-commerce and branding projects by Alexandru Ștefan Z.", "Proiecte selectate de web design, e-commerce și branding realizate de Alexandru Ștefan Z.")}
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <Navbar />

      <main>
        <section className="pt-32 pb-12 md:pt-40 md:pb-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-md:text-center"
            >
              <p className="inline-block text-[11px] tracking-[0.2em] uppercase text-muted-foreground border border-white/10 bg-white/5 rounded-full px-3 py-1 mb-6">
                {t("Portfolio", "Portofoliu")}
              </p>
              <h1 className="text-4xl md:text-6xl font-bold mb-5">
                {t("Selected ", "Proiecte ")}<span className="gradient-text">{t("Projects", "selectate")}</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl max-md:mx-auto">
                {t(
                  "A collection of websites, e-commerce stores and brand identities crafted for clients across Europe. Click any project to see the full case.",
                  "O selecție de site-uri, magazine online și identități de brand create pentru clienți din toată Europa. Apasă pe orice proiect ca să vezi studiul de caz complet."
                )}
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
                  className="h-full"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: Math.min(i, 8) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <article className="group h-full flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden border border-white/5 hover:border-white/15 bg-card/40 transition-colors">
                    <Link
                      to={to(`/project/${project.slug}`)}
                      className="block relative aspect-[4/3] overflow-hidden bg-card"
                      aria-label={`${project.name} — ${t("view project", "vezi proiectul")}`}
                    >
                      <img
                        src={project.image}
                        alt={`${project.name} — ${t("project preview", "previzualizare proiect")}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 gradient-bg" />
                    </Link>
                    <div className="flex flex-col flex-1 p-5 sm:p-6">
                      <p className="text-[10px] sm:text-xs text-muted-foreground tracking-widest uppercase mb-1">
                        {project.location}
                      </p>
                      <h2 className="text-lg sm:text-xl font-semibold mb-2">
                        <Link to={to(`/project/${project.slug}`)} className="hover:text-primary transition-colors">
                          {project.name}
                        </Link>
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-5">
                        {project.description}
                      </p>
                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                        <Link
                          to={to(`/project/${project.slug}`)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors"
                        >
                          {t("View project", "Vezi proiectul")}
                          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                        </Link>
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="nofollow noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                            <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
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
