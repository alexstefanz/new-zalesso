import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState } from "react";
import Lottie from "lottie-react";
import waveHandAnimation from "@/assets/wave-hand.json";

const ContactSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 noise">
      <div ref={ref} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 md:mb-16 flex items-center justify-center gap-2 sm:gap-3"
        >
          <Lottie
            animationData={waveHandAnimation}
            loop
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14"
          />
          Say <span className="gradient-text">Hello</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12"
        >
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4 sm:space-y-6">
            <div>
              <label htmlFor="contact-name" className="block text-[10px] sm:text-xs tracking-widest uppercase text-muted-foreground mb-2 sm:mb-3">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full bg-secondary/50 border border-border rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-[10px] sm:text-xs tracking-widest uppercase text-muted-foreground mb-2 sm:mb-3">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full bg-secondary/50 border border-border rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-[10px] sm:text-xs tracking-widest uppercase text-muted-foreground mb-2 sm:mb-3">
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="w-full bg-secondary/50 border border-border rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="w-full btn-glow text-foreground font-semibold px-6 sm:px-8 py-3 sm:py-4 tracking-wider uppercase text-xs sm:text-sm"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
