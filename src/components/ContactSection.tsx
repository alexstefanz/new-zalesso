import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState } from "react";
import Lottie from "lottie-react";
import waveHandAnimation from "@/assets/wave-hand.json";

const ContactSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // On zalesso.ro (Hostico) the form goes to contact.php; on Netlify previews to Netlify Forms.
      const endpoint = window.location.hostname.endsWith("netlify.app") ? "/__forms.html" : "/contact.php";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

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
          {t("Say ", "Hai să ")}<span className="gradient-text">{t("Hello", "vorbim")}</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12"
        >
          <form name="contact" method="POST" onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Don't fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <div>
              <label htmlFor="contact-name" className="block text-[10px] sm:text-xs tracking-widest uppercase text-muted-foreground mb-2 sm:mb-3">
                {t("Your Name", "Numele tău")}
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full bg-secondary/50 border border-border rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                placeholder={t("John Doe", "Ion Popescu")}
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
                required
                value={form.email}
                onChange={handleChange}
                className="w-full bg-secondary/50 border border-border rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                placeholder={t("john@example.com", "ion@exemplu.ro")}
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-[10px] sm:text-xs tracking-widest uppercase text-muted-foreground mb-2 sm:mb-3">
                {t("Your Message", "Mesajul tău")}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="w-full bg-secondary/50 border border-border rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-4 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all resize-none"
                placeholder={t("Tell me about your project...", "Spune-mi despre proiectul tău...")}
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full disabled:opacity-60 btn-glow text-foreground font-semibold px-6 sm:px-8 py-3 sm:py-4 tracking-wider uppercase text-xs sm:text-sm"
            >
              {status === "sending" ? t("Sending...", "Se trimite...") : t("Send Message", "Trimite mesajul")}
            </button>
            {status === "sent" && (
              <p role="status" className="text-center text-xs sm:text-sm text-primary">
                {t("Thanks! Your message was sent. I'll get back to you soon.", "Mulțumesc! Mesajul a fost trimis. Îți răspund în curând.")}
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="text-center text-xs sm:text-sm text-destructive">
                {t("Something went wrong. Please email me at contact@zalesso.ro.", "Ceva n-a mers. Scrie-mi direct la contact@zalesso.ro.")}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
