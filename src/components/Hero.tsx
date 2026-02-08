import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise">
      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl px-10 py-16 md:px-20 md:py-24 max-w-[1300px] mx-auto border border-border"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-6xl md:text-8xl lg:text-9xl font-wild-world tracking-[0.08em] gradient-text-animated mb-6"
          >
            ZALESSO
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-xl text-foreground tracking-widest uppercase mb-10"
          >
            Bringing your ideas to life.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            href="#contact"
            className="inline-block btn-glow text-foreground font-semibold px-8 py-4 tracking-wider uppercase text-sm"
          >
            Get a Free Consultation
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
