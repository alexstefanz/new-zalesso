import { Linkedin, Facebook } from "lucide-react";
import { useLang } from "@/lib/i18n";

const Footer = () => {
  const { t, to } = useLang();
  return (
    <footer className="py-8 sm:py-12 md:py-16 border-t border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          <div>
            <a href={to("/")} className="inline-block">
              <img src="/logo.png?v=3" alt="ZALESSO Creative Studio Logo" className="h-4 sm:h-5 w-auto" />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
            <a href="tel:+40743588802" className="hover:text-foreground transition-colors">
              +40 743 588 802
            </a>
            <span className="hidden sm:inline">·</span>
            <a href="mailto:contact@zalesso.ro" className="hover:text-foreground transition-colors">
              contact@zalesso.ro
            </a>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="https://www.linkedin.com/in/alexandru-stefan-zorila/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
            >
              <Linkedin size={16} className="sm:w-[18px] sm:h-[18px]" />
            </a>
            <a
              href="https://www.facebook.com/zalesso"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300"
            >
              <Facebook size={16} className="sm:w-[18px] sm:h-[18px]" />
            </a>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 text-center text-[10px] sm:text-xs text-muted-foreground tracking-wider">
          {t("Copyright © ZALESSO – 2026. All rights reserved.", "Copyright © ZALESSO – 2026. Toate drepturile rezervate.")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
