import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";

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

export const projectsData = [
  { 
    slug: "lgbt-sundhed", 
    name: "LGBT Sundhed", 
    location: "Aarhus, DK", 
    image: lgbtSundhedImg,
    description: "A comprehensive health platform designed for the LGBTQ+ community in Denmark, providing resources, support, and healthcare information.",
    services: ["Web Design", "Development", "Branding"],
    year: "2024",
    url: "https://lgbtsundhed.dk/"
  },
  { 
    slug: "la-cimpoesu", 
    name: "La Cimpoesu", 
    location: "Iasi, RO", 
    image: lacimpoesuImg,
    description: "Traditional Romanian restaurant website showcasing authentic cuisine, featuring online reservations and an elegant menu presentation.",
    services: ["Web Design", "Development"],
    year: "2023",
    url: "https://lacimpoesu.ro/"
  },
  { 
    slug: "fire-stopping", 
    name: "Fire Stopping", 
    location: "Iasi, RO", 
    image: fireStoppingImg,
    description: "Professional fire safety and prevention services company website, highlighting their expertise in fire stopping solutions.",
    services: ["Web Design", "Development", "SEO"],
    year: "2023",
    url: "https://firestopping.ro/"
  },
  { 
    slug: "awr-lease-services", 
    name: "AWR Lease Services", 
    location: "Timisoara, RO", 
    image: awrImg,
    description: "Corporate leasing solutions platform offering comprehensive fleet management and vehicle leasing services for businesses.",
    services: ["Web Design", "Development", "Branding"],
    year: "2024"
  },
  { 
    slug: "evans-battlefield-tours", 
    name: "Evans Battlefield Tours", 
    location: "UK", 
    image: evansImg,
    description: "Historical battlefield tour company website offering immersive experiences across European war sites and memorials.",
    services: ["Web Design", "Development"],
    year: "2023"
  },
  { 
    slug: "top-steel-center", 
    name: "Top Steel Center", 
    location: "Iasi, RO", 
    image: topSteelImg,
    description: "Industrial steel supply company website showcasing their product range and manufacturing capabilities.",
    services: ["Web Design", "Development", "Branding"],
    year: "2023",
    url: "https://topsteel.ro/"
  },
  { 
    slug: "magnitude-dance", 
    name: "Magnitude Dance", 
    location: "Iasi, RO", 
    image: magnitudeImg,
    description: "Professional dance studio website featuring class schedules, instructor profiles, and event registrations.",
    services: ["Web Design", "Development"],
    year: "2024",
    url: "https://magnitudedance.ro/"
  },
  { 
    slug: "o-mana-pentru-tine", 
    name: "O Mana Pentru Tine", 
    location: "Iasi, RO", 
    image: oManaImg,
    description: "Non-profit organization website dedicated to community support and charitable initiatives in Romania.",
    services: ["Web Design", "Development", "Branding"],
    year: "2023",
    url: "https://omanapentrutine.ro/"
  },
  { 
    slug: "one-star", 
    name: "One Star", 
    location: "Iasi, RO", 
    image: oneStarImg,
    description: "Creative agency portfolio showcasing innovative design work and digital marketing solutions.",
    services: ["Web Design", "Development"],
    year: "2024",
    url: "https://one-star.ro/"
  },
  { 
    slug: "prima-construct", 
    name: "Prima Construct", 
    location: "Iasi, RO", 
    image: primaImg,
    description: "Construction company website highlighting their building projects, services, and expertise in the construction industry.",
    services: ["Web Design", "Development", "SEO"],
    year: "2023",
    url: "https://primaconstruct.ro/"
  },
  { 
    slug: "reload-media", 
    name: "Reload Media", 
    location: "Timisoara, RO", 
    image: reloadImg,
    description: "Digital media agency website showcasing their creative services, portfolio, and media production capabilities.",
    services: ["Web Design", "Development", "Branding"],
    year: "2024",
    url: "https://reload.ro/"
  },
  { 
    slug: "tazu-dance", 
    name: "Tazu Dance", 
    location: "Iasi, RO", 
    image: tazuDanceImg,
    description: "Dance school website featuring class offerings, performance schedules, and student registration portal.",
    services: ["Web Design", "Development"],
    year: "2023",
    url: "https://tazudance.ro/"
  },
];

const ProjectPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link to="/" className="text-primary hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  const canonical = `https://new-zalesso.lovable.app/project/${project.slug}`;
  const metaDescription = project.description.length > 160
    ? `${project.description.slice(0, 157)}...`
    : project.description;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{`${project.name} — ZALESSO`}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`${project.name} — ZALESSO`} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={`https://new-zalesso.lovable.app${project.image}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.name,
            description: project.description,
            image: `https://new-zalesso.lovable.app${project.image}`,
            url: canonical,
            creator: { "@type": "Person", name: "Alexandru Ștefan Z." },
            dateCreated: project.year,
            locationCreated: project.location,
          })}
        </script>
      </Helmet>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <img src="/logo.png" alt="ZALESSO Creative Studio Logo" className="h-10 w-auto" />
          </Link>
          <Link
            to="/portfolio"
            className="flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
        </div>
      </nav>

      <main>

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          {project.url && (
            <motion.a
              href={project.url}
              target="_blank"
              rel="nofollow noopener noreferrer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute top-0 right-6 lg:right-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-foreground glass border border-white/10 hover:border-white/25 hover:bg-white/10 transition-all duration-300"
            >
              See full project
              <ExternalLink size={15} />
            </motion.a>
          )}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              {project.location}
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">{project.name}</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {project.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Image */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-3xl overflow-hidden border border-border bg-card"
          >
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-auto object-contain"
            />
          </motion.div>
        </div>
      </section>

      {/* Project Details */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h3 className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
                Services
              </h3>
              <ul className="space-y-2">
                {project.services.map((service) => (
                  <li key={service} className="text-lg">
                    {service}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
                Year
              </h3>
              <p className="text-lg">{project.year}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <h3 className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
                Location
              </h3>
              <p className="text-lg">{project.location}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Back to Portfolio */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors border-b border-muted-foreground/30 hover:border-foreground/50 pb-1"
          >
            <ArrowLeft size={16} />
            Back to All Projects
          </Link>
        </div>
      </section>
      </main>
    </div>
  );
};

export default ProjectPage;
