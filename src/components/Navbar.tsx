import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Portfolio", href: "/portfolio", isRoute: true },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "My Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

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
        </div>
      </motion.nav>


      {/* Mobile pill (compact, centered) */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 md:hidden flex flex-col items-center pt-4 pointer-events-none"
        aria-label="Primary mobile"
      >
        <div className="liquid-glass rounded-full px-3 py-2 flex items-center pointer-events-auto">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-foreground p-1.5"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >

            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-3 liquid-glass rounded-2xl overflow-hidden pointer-events-auto"
            >

              <div className="px-6 py-5 flex flex-col gap-4 min-w-[220px]">
                {navLinks.map((link) =>
                  link.isRoute ? (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
