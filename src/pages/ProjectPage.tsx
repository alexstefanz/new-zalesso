import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, MessageCircle, Quote } from "lucide-react";
import Navbar, { WHATSAPP_URL } from "@/components/Navbar";
import ProjectGallery from "@/components/ProjectGallery";
import { useLang, type Lang } from "@/lib/i18n";
import { PROJECTS_RO, LOCATION_RO, SERVICE_RO, CAPTION_RO } from "@/pages/projectsRo";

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

const shots = import.meta.glob("../assets/portfolio/*_[dmxy][0-9].webp", { eager: true, import: "default" }) as Record<string, string>;
const shot = (name: string) => shots[`../assets/portfolio/${name}.webp`];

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
    url: "https://cosuri.gourmetgift.ro/",
    services: ["Web Design", "E-commerce", "Development"],
    year: "2026",
    challenge:
      "Gourmet Gift sells gift baskets to two very different audiences — companies ordering dozens of personalised corporate gifts and people buying a single basket — and needed a shop that works for both, especially in the busy Christmas season.",
    approach:
      "A premium dark-and-gold storefront built around seasonal collections (Gold, Black, Silver and more), a budget filter and recommended Christmas baskets with VAT-exclusive B2B pricing and discounts. Corporate buyers get a dedicated Business Portal and a personalisation section (logo, card, packaging), while a gift finder helps anyone choose by recipient, budget and alcohol preference. On mobile, a bottom navigation bar keeps the shop, search and cart one tap away.",
    gallery: [
      { src: shot("gourmet_gift_x1"), alt: "Gourmet Gift desktop — hero with Christmas collection", device: "desktop" },
      { src: shot("gourmet_gift_d1"), alt: "Gourmet Gift desktop — gift collections", device: "desktop" },
      { src: shot("gourmet_gift_d2"), alt: "Gourmet Gift desktop — recommended Christmas gift baskets", device: "desktop" },
      { src: shot("gourmet_gift_d3"), alt: "Gourmet Gift desktop — corporate personalisation and gift finder", device: "desktop" },
      { src: shot("gourmet_gift_m1"), alt: "Gourmet Gift mobile — hero", device: "mobile" },
      { src: shot("gourmet_gift_m2"), alt: "Gourmet Gift mobile — collections", device: "mobile" },
      { src: shot("gourmet_gift_m3"), alt: "Gourmet Gift mobile — recommended baskets", device: "mobile" },
      { src: shot("gourmet_gift_y1"), alt: "Gourmet Gift mobile — gifts by budget", device: "mobile" },
    ],
  },
  {
    slug: "rentli",
    name: "Rentli",
    location: "Iasi, RO",
    image: rentliImg,
    description: "Rental marketplace for renting anything across Romania, with verified listings, identity verification and secure payments via Stripe.",
    services: ["Web App", "UI/UX Design", "Development"],
    url: "https://rentli.ro/",
    challenge:
      "Rentli lets people rent almost anything from each other across Romania, which only works if owners and renters can trust each other and payments are safe.",
    approach:
      "A marketplace web app with search, verified listings and a clear six-step rental flow tracked in each user's dashboard. Identity verification and 3D Secure payments run through Stripe, a digital handover report with photos documents the condition of every item, and built-in chat keeps the conversation on the platform. The mobile layout uses an app-style bottom bar with a central button for adding a listing.",
    gallery: [
      { src: shot("rentli_x1"), alt: "Rentli desktop — hero with search and trust badges", device: "desktop" },
      { src: shot("rentli_d1"), alt: "Rentli desktop — popular rentals", device: "desktop" },
      { src: shot("rentli_d2"), alt: "Rentli desktop — how a rental works", device: "desktop" },
      { src: shot("rentli_x2"), alt: "Rentli desktop — why users choose Rentli", device: "desktop" },
      { src: shot("rentli_m1"), alt: "Rentli mobile — hero and search", device: "mobile" },
      { src: shot("rentli_m2"), alt: "Rentli mobile — popular rentals", device: "mobile" },
      { src: shot("rentli_m3"), alt: "Rentli mobile — six-step rental flow", device: "mobile" },
      { src: shot("rentli_y1"), alt: "Rentli mobile — protected payments", device: "mobile" },
    ],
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
      { src: shot("venven_festival_x1"), alt: "VenVen Festival desktop — hero", device: "desktop" },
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
    challenge:
      "A law firm in Iași needed a website that explains its practice areas clearly and turns visitors into consultation requests, while building trust from the first screen.",
    approach:
      "A classic dark-green and gold design with dedicated sections for criminal, commercial, civil, family, labour and contravention law. Key figures (years of practice, cases handled, clients, success rate) and a 'why choose us' section build credibility, followed by professional affiliations, an FAQ and consultation calls to action, with a WhatsApp button always within reach.",
    gallery: [
      { src: shot("silviu_gatu_x1"), alt: "Avocat Silviu Gațu desktop — hero", device: "desktop" },
      { src: shot("silviu_gatu_d1"), alt: "Avocat Silviu Gațu desktop — practice areas", device: "desktop" },
      { src: shot("silviu_gatu_d2"), alt: "Avocat Silviu Gațu desktop — track record and consultation call to action", device: "desktop" },
      { src: shot("silviu_gatu_d3"), alt: "Avocat Silviu Gațu desktop — why choose the firm and affiliations", device: "desktop" },
      { src: shot("silviu_gatu_m1"), alt: "Avocat Silviu Gațu mobile — hero", device: "mobile" },
      { src: shot("silviu_gatu_m2"), alt: "Avocat Silviu Gațu mobile — practice areas", device: "mobile" },
      { src: shot("silviu_gatu_m3"), alt: "Avocat Silviu Gațu mobile — why choose the firm", device: "mobile" },
      { src: shot("silviu_gatu_y1"), alt: "Avocat Silviu Gațu mobile — consultation form and FAQ", device: "mobile" },
    ],
  },
  {
    slug: "alex-diaconu",
    name: "Avocat Alex Diaconu",
    location: "Iasi, RO",
    image: alexDiaconuImg,
    description: "Website for a lawyer in Iași offering personalized legal solutions, remote consultations, a blog and FAQ section.",
    url: "https://alexdiaconu.ro/",
    services: ["Web Design", "Development", "SEO"],
    challenge:
      "Alex Diaconu works with clients across several counties in north-east Romania, so the website had to make remote legal assistance as easy to start as an in-office meeting.",
    approach:
      "A navy-and-gold site presenting each practice area — including tax and contravention law — with its main services, plus a section on remote legal assistance for Iași, Neamț, Suceava, Vaslui and Botoșani. It also covers his approach, fees, a blog and an FAQ, with a contact form, map and sticky contact buttons on mobile.",
    gallery: [
      { src: shot("alex_diaconu_x1"), alt: "Avocat Alex Diaconu desktop — hero", device: "desktop" },
      { src: shot("alex_diaconu_d1"), alt: "Avocat Alex Diaconu desktop — practice areas", device: "desktop" },
      { src: shot("alex_diaconu_d2"), alt: "Avocat Alex Diaconu desktop — approach and remote legal assistance", device: "desktop" },
      { src: shot("alex_diaconu_x2"), alt: "Avocat Alex Diaconu desktop — strategy and remote legal assistance", device: "desktop" },
      { src: shot("alex_diaconu_m1"), alt: "Avocat Alex Diaconu mobile — hero", device: "mobile" },
      { src: shot("alex_diaconu_m2"), alt: "Avocat Alex Diaconu mobile — practice areas", device: "mobile" },
      { src: shot("alex_diaconu_m3"), alt: "Avocat Alex Diaconu mobile — remote legal assistance", device: "mobile" },
      { src: shot("alex_diaconu_y1"), alt: "Avocat Alex Diaconu mobile — our strategy", device: "mobile" },
    ],
  },
  {
    slug: "liviu-bran",
    name: "Liviu Bran",
    location: "Iasi, RO",
    image: liviuBranImg,
    description: "Website for the Liviu Bran law office in Iași, covering legal services, corporate legal consulting, the team and media appearances.",
    url: "https://www.liviubran.ro/",
    services: ["Web Design", "Development", "SEO"],
    challenge:
      "An established law office with around 30 years of practice and a team of six lawyers needed a website that reflects its experience and serves both individuals and companies.",
    approach:
      "A clean, editorial layout covering practice areas (criminal, civil, labour, real estate, commercial, and consulting for companies and NGOs), a dedicated corporate consulting section, the team and media appearances. A simple four-step 'how we work together' section explains the process from the first consultation onward.",
    gallery: [
      { src: shot("liviu_bran_x1"), alt: "Liviu Bran desktop — hero and introduction", device: "desktop" },
      { src: shot("liviu_bran_d1"), alt: "Liviu Bran desktop — practice areas", device: "desktop" },
      { src: shot("liviu_bran_d2"), alt: "Liviu Bran desktop — how we work, in 4 steps", device: "desktop" },
      { src: shot("liviu_bran_x2"), alt: "Liviu Bran desktop — contact form", device: "desktop" },
      { src: shot("liviu_bran_m1"), alt: "Liviu Bran mobile — hero", device: "mobile" },
      { src: shot("liviu_bran_m2"), alt: "Liviu Bran mobile — practice areas", device: "mobile" },
      { src: shot("liviu_bran_m3"), alt: "Liviu Bran mobile — how we work", device: "mobile" },
      { src: shot("liviu_bran_y1"), alt: "Liviu Bran mobile — why choose the firm", device: "mobile" },
    ],
  },
  { 
    slug: "lgbt-sundhed", 
    name: "LGBT Sundhed", 
    location: "Aarhus, DK", 
    image: lgbtSundhedImg,
    description: "A comprehensive health platform designed for the LGBTQ+ community in Denmark, providing resources, support, and healthcare information.",
    services: ["Web Design", "Development", "Branding"],
    year: "2024",
    url: "https://lgbtsundhed.dk/",
    challenge:
      "LGBT+ Danmark and Yngre Læger, at the request of the Danish Health Authority, needed one trustworthy place with health information for LGBT+ people and for the healthcare professionals who treat them.",
    approach:
      "A distinctive design with large outline display typography and warm colours, organising the content for both audiences. The site includes topic pages, a newsletter signup and contact information, and stays fully readable on mobile.",
    gallery: [
      { src: shot("lgbt_sundhed_x1"), alt: "LGBT Sundhed desktop — home with the two audiences", device: "desktop" },
      { src: shot("lgbt_sundhed_d1"), alt: "LGBT Sundhed desktop — about section with outline display type", device: "desktop" },
      { src: shot("lgbt_sundhed_d2"), alt: "LGBT Sundhed desktop — newsletter and questions", device: "desktop" },
      { src: shot("lgbt_sundhed_x2"), alt: "LGBT Sundhed desktop — questions and contact", device: "desktop" },
      { src: shot("lgbt_sundhed_m1"), alt: "LGBT Sundhed mobile — home with the two audiences", device: "mobile" },
      { src: shot("lgbt_sundhed_m2"), alt: "LGBT Sundhed mobile — about", device: "mobile" },
      { src: shot("lgbt_sundhed_m3"), alt: "LGBT Sundhed mobile — newsletter and contact", device: "mobile" },
      { src: shot("lgbt_sundhed_y1"), alt: "LGBT Sundhed mobile — contact and partners", device: "mobile" },
    ],
  },
  { 
    slug: "la-cimpoesu", 
    name: "La Cimpoesu", 
    location: "Iasi, RO", 
    image: lacimpoesuImg,
    description: "Website and online shop for a producer of traditional smoked meat, with Christmas packages ordered via WhatsApp and its own shops and restaurants.",
    services: ["Web Design", "Development"],
    year: "2023",
    url: "https://lacimpoesu.ro/",
    challenge:
      "La Cimpoesu produces traditional smoked meat and wanted to sell online, promote its seasonal Christmas packages and point people to its own shops and restaurants.",
    approach:
      "A warm, rustic design with an online shop and cart for its beef, sheep, pork and fish products, a product grid by category, and Christmas packages (250, 300 and 500 lei) ordered directly via WhatsApp. Sections for the shops, restaurants and farm complete the story, and a sticky contact bar on mobile makes ordering by phone or WhatsApp easy.",
    gallery: [
      { src: shot("la_cimpoesu_x1"), alt: "La Cimpoesu desktop — christmas packages hero", device: "desktop" },
      { src: shot("la_cimpoesu_d1"), alt: "La Cimpoesu desktop — traditional products", device: "desktop" },
      { src: shot("la_cimpoesu_d2"), alt: "La Cimpoesu desktop — shops and restaurants", device: "desktop" },
      { src: shot("la_cimpoesu_x2"), alt: "La Cimpoesu desktop — the farm principles and locations", device: "desktop" },
      { src: shot("la_cimpoesu_m1"), alt: "La Cimpoesu mobile — christmas packages", device: "mobile" },
      { src: shot("la_cimpoesu_m2"), alt: "La Cimpoesu mobile — products", device: "mobile" },
      { src: shot("la_cimpoesu_m3"), alt: "La Cimpoesu mobile — shops and restaurants", device: "mobile" },
      { src: shot("la_cimpoesu_y1"), alt: "La Cimpoesu mobile — farm principles", device: "mobile" },
    ],
  },
  { 
    slug: "fire-stopping", 
    name: "Fire Stopping", 
    location: "Iasi, RO", 
    image: fireStoppingImg,
    description: "Bilingual website for a fire protection and anticorrosion engineering company, with its services and representative projects in Romania and abroad.",
    services: ["Web Design", "Development", "SEO"],
    year: "2023",
    url: "https://firestopping.ro/",
    challenge:
      "Fire Stopping Engineering works on large commercial and industrial sites, and its website needed to present a technical service range and serious references to clients in Romania and abroad.",
    approach:
      "A bilingual RO/EN site that groups fire protection and anticorrosion services in a tabbed layout — from consulting and materials to passive fire protection and smoke ducts — next to representative projects with their locations, such as ANAF Brașov, Palas Campus, Leroy Merlin and Galleria Mall Stara Zagora. A portfolio and careers section round it out.",
    gallery: [
      { src: shot("fire_stopping_x1"), alt: "Fire Stopping desktop — hero and service shortcuts", device: "desktop" },
      { src: shot("fire_stopping_d1"), alt: "Fire Stopping desktop — fire protection services", device: "desktop" },
      { src: shot("fire_stopping_d2"), alt: "Fire Stopping desktop — representative projects", device: "desktop" },
      { src: shot("fire_stopping_x2"), alt: "Fire Stopping desktop — three steps and certified materials", device: "desktop" },
      { src: shot("fire_stopping_m1"), alt: "Fire Stopping mobile — hero", device: "mobile" },
      { src: shot("fire_stopping_m2"), alt: "Fire Stopping mobile — services", device: "mobile" },
      { src: shot("fire_stopping_m3"), alt: "Fire Stopping mobile — representative projects", device: "mobile" },
      { src: shot("fire_stopping_y1"), alt: "Fire Stopping mobile — three simple steps", device: "mobile" },
    ],
  },
  { 
    slug: "top-steel-center", 
    name: "Top Steel Center", 
    location: "Iasi, RO", 
    image: topSteelImg,
    description: "Website for a rebar processing factory, presenting its robotised production, products and services, with quick quote requests.",
    services: ["Web Design", "Development", "Branding"],
    year: "2023",
    url: "https://topsteel.ro/",
    challenge:
      "Top Steel Center runs a rebar processing factory and needed to show contractors what its modern, robotised production can do — and make requesting a quote simple.",
    approach:
      "An industrial design with strong photography of the factory, presenting rebar processing, pile reinforcement cages, cutting and drilling services and the product range. Clear quote request calls to action and a sticky contact bar on mobile keep the path to an offer short.",
    gallery: [
      { src: shot("top_steel_center_x1"), alt: "Top Steel Center desktop — hero slider and quote call to action", device: "desktop" },
      { src: shot("top_steel_center_d1"), alt: "Top Steel Center desktop — about the factory and products", device: "desktop" },
      { src: shot("top_steel_center_d2"), alt: "Top Steel Center desktop — rebar processing content", device: "desktop" },
      { src: shot("top_steel_center_x2"), alt: "Top Steel Center desktop — advantages of factory processing", device: "desktop" },
      { src: shot("top_steel_center_m1"), alt: "Top Steel Center mobile — hero slider", device: "mobile" },
      { src: shot("top_steel_center_m2"), alt: "Top Steel Center mobile — about the factory", device: "mobile" },
      { src: shot("top_steel_center_m3"), alt: "Top Steel Center mobile — equipment and quote request", device: "mobile" },
      { src: shot("top_steel_center_y1"), alt: "Top Steel Center mobile — advantages of factory processing", device: "mobile" },
    ],
  },
  { 
    slug: "magnitude-dance", 
    name: "Magnitude Dance", 
    location: "Iasi, RO", 
    image: magnitudeImg,
    description: "Website for a Latin dance school and community in Iași (salsa, bachata, kizomba), with today's class schedule, active enrollments and WhatsApp contact.",
    services: ["Web Design", "Development"],
    year: "2024",
    url: "https://magnitudedance.ro/",
    challenge:
      "Magnitude Dance is a Latin dance school and community in Iași, and its students needed one place to check today's classes, upcoming parties and prices — and new dancers needed an easy way to sign up.",
    approach:
      "A vibrant purple design with a hero that shows today's classes by room and time, upcoming events and parties, and course cards for salsa, bachata, kizomba, wedding dance and more. Membership and pricing cards have a 'reserve your spot' button that opens WhatsApp, and a floating WhatsApp button stays on every screen.",
    gallery: [
      { src: shot("magnitude_dance_x1"), alt: "Magnitude Dance desktop — hero with today's classes and events", device: "desktop" },
      { src: shot("magnitude_dance_d1"), alt: "Magnitude Dance desktop — dance courses", device: "desktop" },
      { src: shot("magnitude_dance_d2"), alt: "Magnitude Dance desktop — memberships and prices", device: "desktop" },
      { src: shot("magnitude_dance_x2"), alt: "Magnitude Dance desktop — why Magnitude", device: "desktop" },
      { src: shot("magnitude_dance_m1"), alt: "Magnitude Dance mobile — hero with today's classes", device: "mobile" },
      { src: shot("magnitude_dance_m2"), alt: "Magnitude Dance mobile — courses", device: "mobile" },
      { src: shot("magnitude_dance_m3"), alt: "Magnitude Dance mobile — memberships and prices", device: "mobile" },
      { src: shot("magnitude_dance_y1"), alt: "Magnitude Dance mobile — upcoming events", device: "mobile" },
    ],
  },
  { 
    slug: "o-mana-pentru-tine", 
    name: "O Mana Pentru Tine", 
    location: "Iasi, RO", 
    image: oManaImg,
    description: "Website for an association supporting disadvantaged children, built to drive donations and tax redirection.",
    services: ["Web Design", "Development", "Branding"],
    year: "2023",
    url: "https://omanapentrutine.ro/",
    challenge:
      "The 'O Mână pentru Tine' association supports children from disadvantaged communities and needed a website that encourages donations and the redirection of income and profit tax.",
    approach:
      "A bright pink-and-navy design with a strong donate call to action and the association's IBAN always visible at the top. It explains who they are and their activity, shows how people and companies can help at no cost by redirecting 3.5% of income tax or 20% of profit tax, and includes a form for doing so. A sticky contact bar makes it easy to call, email or message.",
    gallery: [
      { src: shot("o_mana_pentru_tine_x1"), alt: "O Mana Pentru Tine desktop — hero with donate call to action", device: "desktop" },
      { src: shot("o_mana_pentru_tine_d1"), alt: "O Mana Pentru Tine desktop — about the association and how to help", device: "desktop" },
      { src: shot("o_mana_pentru_tine_d2"), alt: "O Mana Pentru Tine desktop — why support the cause", device: "desktop" },
      { src: shot("o_mana_pentru_tine_x2"), alt: "O Mana Pentru Tine desktop — how to get involved and contact", device: "desktop" },
      { src: shot("o_mana_pentru_tine_m1"), alt: "O Mana Pentru Tine mobile — hero with donate call to action", device: "mobile" },
      { src: shot("o_mana_pentru_tine_m2"), alt: "O Mana Pentru Tine mobile — how you can help", device: "mobile" },
      { src: shot("o_mana_pentru_tine_m3"), alt: "O Mana Pentru Tine mobile — why support the cause", device: "mobile" },
      { src: shot("o_mana_pentru_tine_y1"), alt: "O Mana Pentru Tine mobile — how to get involved", device: "mobile" },
    ],
  },
  { 
    slug: "one-star", 
    name: "One Star", 
    location: "Iasi, RO", 
    image: oneStarImg,
    description: "Online fashion store for evening dresses, outfits, suits and shoes, with collections, wishlist and WhatsApp support.",
    services: ["Web Design", "E-commerce", "Development"],
    year: "2024",
    url: "https://onestar.ro/",
    challenge:
      "One Star sells evening dresses and occasion outfits online, so the shop had to feel elegant while making it fast to browse by occasion and pick the right size.",
    approach:
      "A dark, elegant storefront with an editorial serif headline, shopping by category (civil wedding, evening, long, midi and more) and featured products that show available sizes and prices right on the card. Secure payment, free shipping over 900 lei and WhatsApp support are highlighted up front, with a wishlist and account on every page.",
    gallery: [
      { src: shot("one_star_x1"), alt: "One Star desktop — hero with new collection", device: "desktop" },
      { src: shot("one_star_d1"), alt: "One Star desktop — shop by category", device: "desktop" },
      { src: shot("one_star_d2"), alt: "One Star desktop — featured products with sizes", device: "desktop" },
      { src: shot("one_star_x2"), alt: "One Star desktop — shop by size and footer", device: "desktop" },
      { src: shot("one_star_m1"), alt: "One Star mobile — hero with new collection", device: "mobile" },
      { src: shot("one_star_m2"), alt: "One Star mobile — shop by category", device: "mobile" },
      { src: shot("one_star_m3"), alt: "One Star mobile — featured products", device: "mobile" },
      { src: shot("one_star_y1"), alt: "One Star mobile — shop by size", device: "mobile" },
    ],
  },
  { 
    slug: "prima-construct", 
    name: "Prima Construct", 
    location: "Iasi, RO", 
    image: primaImg,
    description: "Website for a construction company building civil, industrial and agricultural buildings since 2002, with services and portfolio.",
    services: ["Web Design", "Development", "SEO"],
    year: "2023",
    url: "https://primaconstruct.ro/",
    challenge:
      "Prima Construct has built civil, industrial and agricultural buildings since 2002 and needed a website that presents its full range of services and its experience to private and public clients.",
    approach:
      "A clean navy design that walks through the company's complete service — from design and permits to consulting, execution, testing and turnkey handover — with a portfolio grouped by building type and location, EU-funded projects, careers and a 'why choose us' section.",
    gallery: [
      { src: shot("prima_construct_x1"), alt: "Prima Construct desktop — hero with quote call to action", device: "desktop" },
      { src: shot("prima_construct_d1"), alt: "Prima Construct desktop — complete solutions, from design to handover", device: "desktop" },
      { src: shot("prima_construct_d2"), alt: "Prima Construct desktop — why choose Prima Construct", device: "desktop" },
      { src: shot("prima_construct_x2"), alt: "Prima Construct desktop — partners", device: "desktop" },
      { src: shot("prima_construct_m1"), alt: "Prima Construct mobile — hero with quote call to action", device: "mobile" },
      { src: shot("prima_construct_m2"), alt: "Prima Construct mobile — service steps", device: "mobile" },
      { src: shot("prima_construct_m3"), alt: "Prima Construct mobile — why choose Prima Construct", device: "mobile" },
      { src: shot("prima_construct_y1"), alt: "Prima Construct mobile — partners", device: "mobile" },
    ],
  },
  { 
    slug: "reload-media", 
    name: "Reload Media", 
    location: "Timisoara, RO", 
    image: reloadImg,
    description: "Website for a marketing agency in Timișoara offering photo and video, 360° tours and social media management, with a video portfolio.",
    services: ["Web Design", "Development", "Branding"],
    year: "2024",
    url: "https://reload.ro/",
    challenge:
      "Reload is a marketing agency in Timișoara offering photo and video, 360° tours and social media management, and its website had to show the work, not just describe it.",
    approach:
      "A dark, energetic design with the brand's red accents, presenting the three core services, a three-step process (design, build, promote) and a video portfolio of client work. It also covers the industries they work with, an FAQ and contact, with a sticky contact bar on mobile.",
    gallery: [
      { src: shot("reload_media_x1"), alt: "Reload Media desktop — hero and services", device: "desktop" },
      { src: shot("reload_media_d1"), alt: "Reload Media desktop — process: design, build, promote", device: "desktop" },
      { src: shot("reload_media_d2"), alt: "Reload Media desktop — video portfolio", device: "desktop" },
      { src: shot("reload_media_x2"), alt: "Reload Media desktop — contact form", device: "desktop" },
      { src: shot("reload_media_m1"), alt: "Reload Media mobile — services", device: "mobile" },
      { src: shot("reload_media_m2"), alt: "Reload Media mobile — video portfolio", device: "mobile" },
      { src: shot("reload_media_y1"), alt: "Reload Media mobile — fAQ", device: "mobile" },
      { src: shot("reload_media_y2"), alt: "Reload Media mobile — industries they work with", device: "mobile" },
    ],
  },
  { 
    slug: "tazu-dance", 
    name: "Tazu Dance", 
    location: "Iasi, RO", 
    image: tazuDanceImg,
    description: "Website for a dance school in Iași, with choreographers, dance studios, membership prices, schedule and online enrolment.",
    services: ["Web Design", "Development"],
    year: "2023",
    url: "https://tazudance.ro/",
    challenge:
      "Tazu Dance is a dance school in Iași for a young, trend-driven audience, so its website had to feel as energetic as its classes and make enrolling quick.",
    approach:
      "A bold black design with purple gradients, a video hero and an 'Enrol' button always in the header. It presents why to choose Tazu Dance, the choreographers, the dance studios with their sizes, membership prices, the schedule, reviews and a gallery.",
    gallery: [
      { src: shot("tazu_dance_x1"), alt: "Tazu Dance desktop — video hero", device: "desktop" },
      { src: shot("tazu_dance_d1"), alt: "Tazu Dance desktop — why Tazu Dance", device: "desktop" },
      { src: shot("tazu_dance_d2"), alt: "Tazu Dance desktop — dance studios", device: "desktop" },
      { src: shot("tazu_dance_d3"), alt: "Tazu Dance desktop — memberships", device: "desktop" },
      { src: shot("tazu_dance_m1"), alt: "Tazu Dance mobile — hero with video background", device: "mobile" },
      { src: shot("tazu_dance_m2"), alt: "Tazu Dance mobile — why Tazu Dance", device: "mobile" },
      { src: shot("tazu_dance_m3"), alt: "Tazu Dance mobile — memberships", device: "mobile" },
      { src: shot("tazu_dance_y1"), alt: "Tazu Dance mobile — dance studios", device: "mobile" },
    ],
  },
];

/** A project with its text in the requested language (English is the source). */
export const localizeProject = (p: Project, lang: Lang): Project => {
  if (lang === "en") return p;
  const ro = PROJECTS_RO[p.slug];
  return {
    ...p,
    location: LOCATION_RO[p.location.trim()] ?? p.location,
    services: p.services.map((s) => SERVICE_RO[s] ?? s),
    description: ro?.description ?? p.description,
    challenge: ro?.challenge ?? p.challenge,
    approach: ro?.approach ?? p.approach,
    result: ro?.result ?? p.result,
    gallery: p.gallery?.map((g) => {
      const m = g.alt.match(/^(.*) (desktop|mobile) — (.*)$/);
      if (!m) return g;
      return { ...g, alt: `${m[1]} ${m[2] === "mobile" ? "mobil" : "desktop"} — ${CAPTION_RO[m[3]] ?? m[3]}` };
    }),
  };
};

export const useProjects = () => {
  const { lang } = useLang();
  return projectsData.map((p) => localizeProject(p, lang));
};

const ProjectPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, to } = useLang();
  const projects = projectsData.map((p) => localizeProject(p, lang));
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">{t("Project Not Found", "Proiectul nu a fost găsit")}</h1>
          <Link to={to("/")} className="text-primary hover:underline">
            {t("Go back home", "Înapoi la pagina principală")}
          </Link>
        </div>
      </div>
    );
  }

  const canonical = `https://zalesso.ro${to(`/project/${project.slug}`)}`;
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const caseBlocks = [
    { title: t("The challenge", "Provocarea"), text: project.challenge },
    { title: t("What I did", "Ce am făcut"), text: project.approach },
    { title: t("The result", "Rezultatul"), text: project.result },
  ].filter((b): b is { title: string; text: string } => Boolean(b.text));
  const metaDescription = project.description.length > 160
    ? `${project.description.slice(0, 157)}...`
    : project.description;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{t(`${project.name} — ZALESSO`, `${project.name} — Studiu de caz | ZALESSO`)}</title>
        <meta name="description" content={metaDescription} />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={t(`${project.name} — ZALESSO`, `${project.name} — Studiu de caz | ZALESSO`)} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={`https://zalesso.ro${project.image}`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.name,
            inLanguage: lang,
            description: project.description,
            image: `https://zalesso.ro${project.image}`,
            url: canonical,
            creator: { "@type": "Person", name: "Alexandru Ștefan Z." },
            ...(project.year ? { dateCreated: project.year } : {}),
            locationCreated: project.location,
          })}
        </script>
      </Helmet>
      <Navbar />

      <main>

      {/* Hero Section */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-md:text-center"
          >
            <p className="text-sm tracking-widest uppercase text-muted-foreground mb-4">
              {t("Case study", "Studiu de caz")}
            </p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">{project.name}</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl max-md:mx-auto">
              {project.description}
            </p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-foreground max-md:w-full max-md:justify-center glass border border-white/15 hover:border-white/30 hover:bg-white/10 transition-all duration-300"
              >
                {t("Visit live website", "Vezi site-ul live")}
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
            aria-label={t("Project details", "Detalii proiect")}
          >
            <div className="p-5 md:p-6">
              <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-3">{t("Services", "Servicii")}</h2>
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
                    <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">{t("Year", "An")}</h2>
                    <p className="text-lg font-medium">{project.year}</p>
                  </div>
                )}
                <div>
                  <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">{t("Location", "Locație")}</h2>
                  <p className="text-lg font-medium">{project.location}</p>
                </div>
              </div>
            )}

            {project.techStack && project.techStack.length > 0 && (
              <div className="p-5 md:p-6">
                <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">{t("Built with", "Tehnologii")}</h2>
                <p className="text-base">{project.techStack.join(" · ")}</p>
              </div>
            )}

            {project.url && (
              <div className="p-5 md:p-6">
                <h2 className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5">{t("Website", "Site")}</h2>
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
                  className="rounded-2xl border border-white/10 bg-card/40 p-6 md:p-8 max-md:text-center"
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
      {project.gallery && project.gallery.length > 0 && (
        <ProjectGallery gallery={project.gallery} name={project.name} />
      )}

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
                {t("Have a project like ", "Ai în minte un proiect ca ")}<span className="gradient-text">{t("this", "acesta")}</span>?
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                {t("Websites, e-commerce and AI automations for small businesses. Tell me what you need and I'll get back to you quickly.", "Site-uri, magazine online și automatizări AI pentru afaceri mici. Spune-mi de ce ai nevoie și îți răspund rapid.")}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-sm:items-stretch">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white max-sm:w-full max-sm:justify-center bg-[#25D366] hover:brightness-110 transition"
                >
                  <MessageCircle size={18} />
                  {t("Chat on WhatsApp", "Scrie-mi pe WhatsApp")}
                </a>
                <Link
                  to={to("/#contact")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-foreground max-sm:w-full max-sm:justify-center glass border border-white/15 hover:border-white/30 hover:bg-white/10 transition"
                >
                  {t("Send a message", "Trimite un mesaj")}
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
            <Link to={to(`/project/${prev.slug}`)} className="group">
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2 inline-flex items-center gap-2">
                <ArrowLeft size={14} /> {t("Previous", "Anterior")}
              </p>
              <p className="text-lg md:text-2xl font-semibold group-hover:text-primary transition-colors">{prev.name}</p>
            </Link>
            <Link to={to(`/project/${next.slug}`)} className="group text-right">
              <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2 inline-flex items-center gap-2">
                {t("Next", "Următorul")} <ArrowRight size={14} />
              </p>
              <p className="text-lg md:text-2xl font-semibold group-hover:text-primary transition-colors">{next.name}</p>
            </Link>
          </div>
          <div className="text-center mt-12">
            <Link
              to={to("/portfolio")}
              className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors border-b border-muted-foreground/30 hover:border-foreground/50 pb-1"
            >
              <ArrowLeft size={16} />
              {t("Back to All Projects", "Înapoi la toate proiectele")}
            </Link>
          </div>
        </div>
      </section>
      </main>
    </div>
  );
};

export default ProjectPage;
