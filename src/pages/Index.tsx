import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ClientsMarquee from "@/components/ClientsMarquee";
import ServicesSection from "@/components/ServicesSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Helmet>
        <title>Websites, E-commerce & AI Automations for Small Businesses · Iași, Romania | Zorilă Alexandru Ștefan</title>
        <meta name="description" content="Zorilă Alexandru Ștefan builds websites, e-commerce stores and AI automations for small businesses. Based in Iași, Romania." />
        <link rel="canonical" href="https://zalesso.ro/" />
        <meta property="og:title" content="Websites, E-commerce & AI Automations for Small Businesses · Iași, Romania | Zorilă Alexandru Ștefan" />
        <meta property="og:description" content="Zorilă Alexandru Ștefan builds websites, e-commerce stores and AI automations for small businesses. Based in Iași, Romania." />
        <meta property="og:url" content="https://zalesso.ro/" />
        <meta property="og:type" content="website" />
      </Helmet>
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <AboutSection />
        <ClientsMarquee />
        <ServicesSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
