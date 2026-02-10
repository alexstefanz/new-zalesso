import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const clients = [
  { name: "Magnitude Dance", logo: "https://zalesso.ro/wp-content/uploads/2025/02/Magnitude-Dance.png" },
  { name: "Prima Construct", logo: "https://zalesso.ro/wp-content/uploads/2025/02/Prima-Construct.png" },
  { name: "Top Steel Center", logo: "https://zalesso.ro/wp-content/uploads/2025/02/Top-Steel-Center-1.png" },
  { name: "Advance Online", logo: "https://zalesso.ro/wp-content/uploads/2025/02/Advance-Online1.png" },
  { name: "Tazu Dance", logo: "https://zalesso.ro/wp-content/uploads/2025/02/Tazu-Dance-1.png" },
  { name: "La Cimpoesu", logo: "https://zalesso.ro/wp-content/uploads/2025/02/La-Cimpoesu-1.png" },
  { name: "Fire Stopping", logo: "https://zalesso.ro/wp-content/uploads/2025/02/Fire-Stopping-1.png" },
  { name: "Lumio Energy", logo: "https://zalesso.ro/wp-content/uploads/2025/02/Lumio-Energy-1.png" },
  { name: "Maparom Invest", logo: "https://zalesso.ro/wp-content/uploads/2025/02/Maparom-Invest.png" },
  { name: "Reload Media", logo: "https://zalesso.ro/wp-content/uploads/2025/02/Reload-Media-1.png" },
  { name: "Salon Alissia", logo: "https://zalesso.ro/wp-content/uploads/2025/02/Salon-Alissia.png" },
  { name: "Wash Deluxe", logo: "https://zalesso.ro/wp-content/uploads/2025/05/wash-deluxe.png" },
  { name: "O Mana Pentru Tine", logo: "https://zalesso.ro/wp-content/uploads/2025/05/O-Mana-Pentru-Tine.png" },
  { name: "One Star", logo: "https://zalesso.ro/wp-content/uploads/2025/10/one-star-1.png" },
];

const ClientsMarquee = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-12 sm:py-16 md:py-20 overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 md:mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold"
        >
          Clients <span className="gradient-text">I worked with</span>
        </motion.h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl sm:rounded-2xl border border-border bg-card/50 p-4 sm:p-6 md:p-8">
          <Carousel
            opts={{
              dragFree: true,
              loop: true,
              align: "start",
            }}
            plugins={[
              Autoplay({ delay: 3000, stopOnInteraction: false }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-2">
              {clients.map((client) => (
                <CarouselItem
                  key={client.name}
                  className="pl-2 basis-1/2 sm:basis-1/3 md:basis-1/4"
                >
                  <div className="flex flex-col items-center justify-center gap-3 h-36 sm:h-40 md:h-44 px-2 opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0">
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="max-h-[85%] max-w-[100%] object-contain"
                      loading="lazy"
                    />
                    <span className="text-xs text-muted-foreground text-center truncate w-full">
                      {client.name}
                    </span>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default ClientsMarquee;
