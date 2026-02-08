import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise">
      {/* Animated gradient mesh */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 animate-gradient-shift"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, hsl(152 60% 25% / 0.4) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, hsl(270 50% 30% / 0.4) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, hsl(152 60% 20% / 0.2) 0%, transparent 50%)",
            backgroundSize: "200% 200%",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 30% 20%, hsl(270 50% 20% / 0.3) 0%, transparent 40%), radial-gradient(circle at 70% 80%, hsl(152 60% 20% / 0.3) 0%, transparent 40%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="glass rounded-3xl px-10 py-16 md:px-20 md:py-24 max-w-3xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-[0.15em] text-glow gradient-text mb-6"
          >
            ZALESSO
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground tracking-wide mb-10"
          >
            Bringing your ideas to life.
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            href="#contact"
            className="inline-block gradient-bg text-primary-foreground font-semibold px-8 py-4 rounded-2xl tracking-wider uppercase text-sm hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105"
          >
            Get a Free Consultation
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
