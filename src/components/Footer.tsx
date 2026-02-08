import { Linkedin, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 border-t border-border/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <a href="#" className="text-2xl font-bold tracking-[0.2em] gradient-text">
              ZALESSO
            </a>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-muted-foreground">
            <a href="tel:+40747558484" className="hover:text-foreground transition-colors">
              +40 747 558 484
            </a>
            <span className="hidden md:inline">·</span>
            <a href="mailto:contact@zalesso.ro" className="hover:text-foreground transition-colors">
              contact@zalesso.ro
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/zalesso/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://www.facebook.com/zalesso"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-muted-foreground tracking-wider">
          Copyright © ZALESSO – 2026. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
