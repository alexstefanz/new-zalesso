import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";

import fireStoppingImg from "@/assets/portfolio/fire_stopping.webp";
import lacimpoesuImg from "@/assets/portfolio/lacimpoesu.webp";
import lgbtSundhedImg from "@/assets/portfolio/lgbt_sundhed.webp";
import topSteelImg from "@/assets/portfolio/top_steel.webp";
import magnitudeImg from "@/assets/portfolio/magnitude.webp";
import oManaImg from "@/assets/portfolio/o_mana_pentru_tine.webp";
import oneStarImg from "@/assets/portfolio/one_star.webp";
import primaImg from "@/assets/portfolio/prima.webp";
import reloadImg from "@/assets/portfolio/reload.webp";
import tazuDanceImg from "@/assets/portfolio/tazu_dance.webp";
import gourmetGiftImg from "@/assets/portfolio/gourmet_gift.webp";
import rentliImg from "@/assets/portfolio/rentli.webp";
import venvenImg from "@/assets/portfolio/venven.webp";
import silviuGatuImg from "@/assets/portfolio/silviu_gatu.webp";
import alexDiaconuImg from "@/assets/portfolio/alex_diaconu.webp";
import liviuBranImg from "@/assets/portfolio/liviu_bran.webp";

type Project = {
  slug: string;
  name: string;
  location: string;
  image: string;
  description: string;
  services: string[];
  year?: string;
  url?: string;
};

export const projectsData: Project[] = [
  {
    slug: "gourmet-gift",
    name: "Gourmet Gift",
    location: "Constanta, RO",
    image: gourmetGiftImg,
    description: "E-commerce store for corporate gifts and Christmas gift baskets, with B2B quote requests, volume discounts and nationwide delivery.",
    services: ["Web Design", "E-commerce", "Development"],
    year: "2026",
  },
  {
    slug: "rentli",
    name: "Rentli",
    location: "Iasi, RO",
    image: rentliImg,
    description: "Rental marketplace for renting anything across Romania, with verified listings, identity verification and secure payments via Stripe.",
    services: ["Web App", "UI/UX Design", "Development"],
    url: "https://rentli.ro/",
  },
  {
    slug: "venven-festival",
    name: "VenVen Festival",
    location: "Iasi, RO",
    image: venvenImg,
    description: "Website for a four-day Latin dance festival in Iași, with lineup, ticket sales and bilingual EN/RO content.",
    services: ["Web Design", "Development", "Branding"],
    year: "2026",
  },
  {
    slug: "silviu-gatu",
    name: "Avocat Silviu Gațu",
    location: "Iasi, RO",
    image: silviuGatuImg,
    description: "Law firm website for a lawyer in Iași, presenting practice areas such as criminal, commercial, civil, family and labour law, with consultation requests.",
    services: ["Web Design", "Development", "SEO"],
    url: "https://silviugatu.ro/",
  },
  {
    slug: "alex-diaconu",
    name: "Avocat Alex Diaconu",
    location: "Iasi, RO",
    image: alexDiaconuImg,
    description: "Website for a lawyer in Iași offering personalized legal solutions, remote consultations, a blog and FAQ section.",
    services: ["Web Design", "Development", "SEO"],
  },
  {
    slug: "liviu-bran",
    name: "Liviu Bran",
    location: "Iasi, RO",
    image: liviuBranImg,
    description: "Website for the Liviu Bran law office in Iași, covering legal services, corporate legal consulting, the team and media appearances.",
    services: ["Web Design", "Development", "SEO"],
  },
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
    description: "Website for a Latin dance school and community in Iași (salsa, bachata, kizomba), with today's class schedule, active enrollments and WhatsApp contact.",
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
    description: "Online fashion store for evening dresses, outfits, suits and shoes, with collections, wishlist and WhatsApp support.",
    services: ["Web Design", "E-commerce", "Development"],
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

  const canonical = `https://zalesso.ro/project/${project.slug}`;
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
        <meta property="og:image" content={`https://zalesso.ro${project.image}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.name,
            description: project.description,
            image: `https://zalesso.ro${project.image}`,
            url: canonical,
            creator: { "@type": "Person", name: "Alexandru Ștefan Z." },
            ...(project.year ? { dateCreated: project.year } : {}),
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

            {project.year && (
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
            )}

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
