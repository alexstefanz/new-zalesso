import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, MessageCircle, Quote } from "lucide-react";
import { WHATSAPP_URL } from "@/components/Navbar";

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
import venvenLineupImg from "@/assets/portfolio/venven_lineup.webp";
import venvenPassesImg from "@/assets/portfolio/venven_passes.webp";
import venvenFaqImg from "@/assets/portfolio/venven_faq.webp";
import venvenMHeroImg from "@/assets/portfolio/venven_m_hero.webp";
import venvenMLineupImg from "@/assets/portfolio/venven_m_lineup.webp";
import venvenMPassesImg from "@/assets/portfolio/venven_m_passes.webp";
import venvenMFaqImg from "@/assets/portfolio/venven_m_faq.webp";

type Project = {
  slug: string;
  name: string;
  location: string;
  image: string;
  description: string;
  services: string[];
  year?: string;
  url?: string;
  /** Case study blocks — each one only shows when filled in */
  challenge?: string;
  approach?: string;
  result?: string;
  techStack?: string[];
  gallery?: { src: string; alt: string; device?: "desktop" | "mobile" }[];
  testimonial?: { quote: string; author: string; role?: string };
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
    challenge:
      "VenVen needed one place to present a four-day Latin dance festival (22–26 October 2026, Agora Center Iași) to both Romanian and international dancers — and to sell passes online.",
    approach:
      "A bold, illustration-led design built on the festival's warm red identity and a bilingual EN/RO structure. The site includes a filterable lineup (international, national and DJs) with profiles for 25+ artists, ticket passes with early-bird pricing, a festival schedule, last year's aftermovie, an FAQ and a partners section — all mobile-first, with accounts and a built-in cart for buying passes online.",
    gallery: [
      { src: venvenLineupImg, alt: "VenVen desktop — filterable artist lineup", device: "desktop" },
      { src: venvenPassesImg, alt: "VenVen desktop — festival passes with early-bird pricing", device: "desktop" },
      { src: venvenFaqImg, alt: "VenVen desktop — FAQ, organisers and partners", device: "desktop" },
      { src: venvenMHeroImg, alt: "VenVen mobile — hero", device: "mobile" },
      { src: venvenMLineupImg, alt: "VenVen mobile — lineup", device: "mobile" },
      { src: venvenMPassesImg, alt: "VenVen mobile — Full Pass", device: "mobile" },
      { src: venvenMFaqImg, alt: "VenVen mobile — FAQ", device: "mobile" },
    ],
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
  const idx = projectsData.findIndex((p) => p.slug === project.slug);
  const prev = projectsData[(idx - 1 + projectsData.length) % projectsData.length];
  const next = projectsData[(idx + 1) % projectsData.length];
  const caseBlocks = [
    { title: "The challenge", text: project.challenge },
    { title: "What I did", text: project.approach },
    { title: "The result", text: project.result },
  ].filter((b): b is { title: string; text: string } => Boolean(b.text));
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
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              Case study
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">{project.name}</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {project.description}
            </p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-foreground glass border border-white/15 hover:border-white/30 hover:bg-white/10 transition-all duration-300"
              >
                Visit live website
                <ExternalLink size={15} />
              </a>
            )}
          </motion.div>

          {/* Project facts */}
          <motion.aside
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm divide-y divide-white/10"
            aria-label="Project details"
          >
            <div className="p-5 md:p-6">
              <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Services</h2>
              <ul className="flex flex-wrap gap-2">
                {project.services.map((service) => (
                  <li
                    key={service}
                    className="px-3 py-1.5 rounded-full text-sm bg-white/5 border border-white/10 text-foreground"
                  >
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {(project.year || project.location) && (
              <div className="p-5 md:p-6 grid grid-cols-2 gap-4">
                {project.year && (
                  <div>
                    <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">Year</h2>
                    <p className="text-lg font-medium">{project.year}</p>
                  </div>
                )}
                <div>
                  <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">Location</h2>
                  <p className="text-lg font-medium">{project.location}</p>
                </div>
              </div>
            )}

            {project.techStack && project.techStack.length > 0 && (
              <div className="p-5 md:p-6">
                <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">Built with</h2>
                <p className="text-base">{project.techStack.join(" · ")}</p>
              </div>
            )}

            {project.url && (
              <div className="p-5 md:p-6">
                <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">Website</h2>
                <a
                  href={project.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base hover:text-primary transition-colors"
                >
                  {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  <ExternalLink size={14} />
                </a>
              </div>
            )}
          </motion.aside>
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

      {/* Case study */}
      {caseBlocks.length > 0 && (
        <section className="pb-20 md:pb-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className={`grid grid-cols-1 gap-6 ${caseBlocks.length === 3 ? "md:grid-cols-3" : caseBlocks.length === 2 ? "md:grid-cols-2" : ""}`}>
              {caseBlocks.map((block, i) => (
                <motion.div
                  key={block.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-card/40 p-6 md:p-8"
                >
                  <p className="text-xs tracking-widest uppercase text-primary mb-3">0{i + 1}</p>
                  <h2 className="text-xl md:text-2xl font-semibold mb-3">{block.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{block.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (() => {
        const desktopShots = project.gallery.filter((g) => g.device !== "mobile");
        const mobileShots = project.gallery.filter((g) => g.device === "mobile");
        return (
          <section className="pb-20 md:pb-28">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
              {desktopShots.length > 0 && (
                <div>
                  <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-6">Desktop</h2>
                  <div className="space-y-8">
                    {desktopShots.map((g) => (
                      <motion.figure
                        key={g.src}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                        className="rounded-2xl overflow-hidden border border-white/10 bg-card shadow-2xl"
                      >
                        <div className="flex items-center gap-1.5 px-4 py-3 bg-white/5 border-b border-white/10" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                        </div>
                        <img src={g.src} alt={g.alt} className="w-full h-auto block" loading="lazy" />
                      </motion.figure>
                    ))}
                  </div>
                </div>
              )}
              {mobileShots.length > 0 && (
                <div>
                  <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-6">Mobile</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {mobileShots.map((g, i) => (
                      <motion.figure
                        key={g.src}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.6, delay: i * 0.08 }}
                        className="rounded-[1.75rem] p-1.5 bg-gradient-to-b from-white/15 to-white/5 border border-white/10 shadow-2xl"
                      >
                        <img src={g.src} alt={g.alt} className="w-full h-auto block rounded-[1.4rem]" loading="lazy" />
                      </motion.figure>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })()}

      {/* Testimonial */}
      {project.testimonial && (
        <section className="pb-20 md:pb-28">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <Quote className="mx-auto mb-6 text-primary" size={36} strokeWidth={1.5} />
            <blockquote className="text-2xl md:text-3xl font-medium leading-snug mb-6">
              “{project.testimonial.quote}”
            </blockquote>
            <p className="text-muted-foreground">
              {project.testimonial.author}
              {project.testimonial.role && <span> · {project.testimonial.role}</span>}
            </p>
          </div>
        </section>
      )}

      {/* Call to action */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 p-8 md:p-14 text-center">
            <div className="absolute inset-0 gradient-bg opacity-15 pointer-events-none" />
            <div className="relative">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Have a project like <span className="gradient-text">this</span> in mind?
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                Websites, e-commerce and AI automations for small businesses. Tell me what you need and I'll get back to you quickly.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#25D366] hover:brightness-110 transition"
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </a>
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-foreground glass border border-white/15 hover:border-white/30 hover:bg-white/10 transition"
                >
                  Send a message
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Previous / next project */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-8">
            <Link to={`/project/${prev.slug}`} className="group">
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2 inline-flex items-center gap-2">
                <ArrowLeft size={14} /> Previous
              </p>
              <p className="text-lg md:text-2xl font-semibold group-hover:text-primary transition-colors">{prev.name}</p>
            </Link>
            <Link to={`/project/${next.slug}`} className="group text-right">
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2 inline-flex items-center gap-2">
                Next <ArrowRight size={14} />
              </p>
              <p className="text-lg md:text-2xl font-semibold group-hover:text-primary transition-colors">{next.name}</p>
            </Link>
          </div>
          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors border-b border-muted-foreground/30 hover:border-foreground/50 pb-1"
            >
              <ArrowLeft size={16} />
              Back to All Projects
            </Link>
          </div>
        </div>
      </section>
      </main>
    </div>
  );
};

export default ProjectPage;
