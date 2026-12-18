import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import LangSwitch from "@/components/LangSwitch";

const baseLinks = [
  { en: "Home", ro: "Acasă", href: "/", isRoute: true },
  { en: "Portfolio", ro: "Portofoliu", href: "/portfolio", isRoute: true },
  { en: "About", ro: "Despre", href: "/#about" },
  { en: "Services", ro: "Servicii", href: "/#services" },
  { en: "My Experience", ro: "Experiență", href: "/#experience" },
  { en: "Contact", ro: "Contact", href: "/#contact" },
];

export const WHATSAPP_URL = "https://wa.me/40743588802";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// "Home" on the homepage itself: scroll back to the top instead of doing nothing
const scrollTopIfHome = (href: string) => {
  if ((href === "/" || href === "/ro") && window.location.pathname === href) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, to } = useLang();
  const navLinks = baseLinks.map((l) => ({ label: t(l.en, l.ro), href: to(l.href), isRoute: l.isRoute }));

  // Lock page scroll and close on Escape while the off-canvas menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop centered glass pill */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 hidden md:flex justify-center pt-4 sm:pt-6 pointer-events-none"
        aria-label="Primary"
      >
        <div className="liquid-glass rounded-full px-2 py-2 flex items-center gap-1 pointer-events-auto">
          {navLinks.map((link) =>
            link.isRoute ? (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => scrollTopIfHome(link.href)}
                className="relative px-4 lg:px-5 py-2 rounded-full text-xs lg:text-[13px] tracking-widest uppercase text-muted-foreground hover:text-foreground transition-all duration-300 hover:bg-foreground/5"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 lg:px-5 py-2 rounded-full text-xs lg:text-[13px] tracking-widest uppercase text-muted-foreground hover:text-foreground transition-all duration-300 hover:bg-foreground/5"
              >
                {link.label}
              </a>
            )
          )}
          <span className="w-px h-5 bg-foreground/15 mx-1" aria-hidden="true" />
          <LangSwitch className="mr-1" />
        </div>
      </motion.nav>


      {/* Mobile bar: logo left, WhatsApp + menu right */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 md:hidden px-3 pt-3 pointer-events-none"
        aria-label="Primary mobile"
      >
        <div className="liquid-glass rounded-2xl pl-4 pr-2 py-2 flex items-center justify-between pointer-events-auto">
          <a href={to("/")} aria-label="ZALESSO — home" className="flex items-center">
            <img src="/logo.png?v=3" alt="ZALESSO" className="h-6 w-auto max-w-[36vw] object-contain object-left" />
          </a>
          <div className="flex items-center gap-2">
            <LangSwitch />
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("Chat on WhatsApp", "Scrie-mi pe WhatsApp")}
              className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#25D366] text-white shadow-[0_0_20px_rgba(37,211,102,0.35)] active:scale-95 transition-transform"
            >
              <WhatsAppIcon className="w-6 h-6" />
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-11 h-11 rounded-xl flex items-center justify-center bg-foreground/10 border border-foreground/15 text-foreground active:scale-95 transition-transform"
              aria-label={mobileOpen ? t("Close menu", "Închide meniul") : t("Open menu", "Deschide meniul")}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

      </motion.nav>

      {/* Mobile off-canvas menu — slides in from the left */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              key="panel"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-0 bottom-0 w-[82vw] max-w-sm bg-card/95 backdrop-blur-xl border-r border-white/10 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between pl-6 pr-3 pt-5 pb-4 border-b border-white/10">
                <img src="/logo.png?v=3" alt="ZALESSO" className="h-6 w-auto max-w-[55vw] object-contain object-left" />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-11 h-11 rounded-xl flex items-center justify-center bg-foreground/10 border border-foreground/15 text-foreground active:scale-95 transition-transform"
                  aria-label={t("Close menu", "Închide meniul")}
                >
                  <X size={24} />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-6 py-6 flex flex-col">
                {navLinks.map((link, i) => {
                  const cls =
                    "py-4 border-b border-white/5 text-lg tracking-widest uppercase text-foreground/80 hover:text-foreground transition-colors";
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                      className="flex flex-col"
                    >
                      {link.isRoute ? (
                        <Link
                          to={link.href}
                          onClick={() => {
                            setMobileOpen(false);
                            scrollTopIfHome(link.href);
                          }}
                          className={cls}
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a href={link.href} onClick={() => setMobileOpen(false)} className={cls}>
                          {link.label}
                        </a>
                      )}
                    </motion.div>
                  );
                })}
              </nav>
              <div className="p-6 border-t border-white/10 flex flex-col gap-4">
                <LangSwitch className="self-center" onSwitch={() => setMobileOpen(false)} />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#25D366] hover:brightness-110 transition"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  {t("Chat on WhatsApp", "Scrie-mi pe WhatsApp")}
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
