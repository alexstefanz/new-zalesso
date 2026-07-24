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
        <title>ZALESSO — Web & Graphic Designer</title>
        <meta name="description" content="Premium portfolio of Alexandru Ștefan Z. — Web & Graphic Designer based in Iași, Romania." />
        <link rel="canonical" href="https://new-zalesso.lovable.app/" />
        <meta property="og:title" content="ZALESSO — Web & Graphic Designer" />
        <meta property="og:description" content="Bringing your ideas to life. Premium web & graphic design portfolio." />
        <meta property="og:url" content="https://new-zalesso.lovable.app/" />
        <meta property="og:type" content="website" />
      </Helmet>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ProjectsSection />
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
