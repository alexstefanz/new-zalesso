import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-[70vh] sm:min-h-[80vh] md:min-h-screen flex items-center justify-center overflow-hidden noise pt-16 sm:pt-20">
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl sm:rounded-3xl px-5 py-8 sm:px-10 sm:py-12 md:px-20 md:py-24 max-w-[1300px] mx-auto border border-border"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-wild-world tracking-[0.08em] gradient-text-animated mb-4 sm:mb-6"
          >
            ZALESSO
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-foreground tracking-widest uppercase mb-6 sm:mb-10"
          >
            Bringing your ideas to life.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            href="#contact"
            className="inline-block btn-glow text-foreground font-semibold px-6 sm:px-8 py-3 sm:py-4 tracking-wider uppercase text-xs sm:text-sm"
          >
            Get a Free Consultation
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
