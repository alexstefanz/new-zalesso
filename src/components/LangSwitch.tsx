import { Link, useLocation } from "react-router-dom";
import { langFromPath, toEnPath, toRoPath } from "@/lib/i18n";

/** EN / RO toggle that keeps the visitor on the same page (and scroll position). */
const LangSwitch = ({ className = "", onSwitch }: { className?: string; onSwitch?: () => void }) => {
  const { pathname, hash } = useLocation();
  const lang = langFromPath(pathname);
  const items = [
    { code: "en" as const, label: "EN", href: toEnPath(pathname) + hash, name: "English" },
    { code: "ro" as const, label: "RO", href: toRoPath(pathname) + hash, name: "Română" },
  ];
  return (
    <div className={`flex items-center rounded-full bg-foreground/5 border border-foreground/10 p-0.5 ${className}`} role="group" aria-label="Language">
      {items.map((it) => {
        const active = it.code === lang;
        return (
          <Link
            key={it.code}
            to={it.href}
            state={{ keepScroll: true }}
            onClick={onSwitch}
            hrefLang={it.code}
            lang={it.code}
            aria-label={it.name}
            aria-current={active ? "true" : undefined}
            className={`px-2.5 py-1 rounded-full text-[11px] tracking-widest font-medium transition-colors ${
              active ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {it.label}
          </Link>
        );
      })}
    </div>
  );
};

export default LangSwitch;
