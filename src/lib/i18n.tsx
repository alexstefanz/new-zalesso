import { useLocation } from "react-router-dom";

export type Lang = "en" | "ro";

export const SITE = "https://zalesso.ro";

/** Language comes from the URL: anything under /ro is Romanian, the rest English. */
export const langFromPath = (pathname: string): Lang =>
  pathname === "/ro" || pathname.startsWith("/ro/") ? "ro" : "en";

/** The same page in English (strips the /ro prefix). */
export const toEnPath = (pathname: string) => {
  if (pathname === "/ro" || pathname === "/ro/") return "/";
  return pathname.startsWith("/ro/") ? pathname.slice(3) : pathname;
};

/** The same page in Romanian (adds the /ro prefix). */
export const toRoPath = (pathname: string) => {
  const en = toEnPath(pathname);
  return en === "/" ? "/ro" : `/ro${en}`;
};

export const useLang = () => {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);

  /** Pick the English or Romanian version of a value. */
  const t = <T,>(en: T, ro: T): T => (lang === "ro" ? ro : en);

  /** Turn an English path ("/portfolio", "/#contact") into a path in the current language. */
  const to = (path: string) => {
    if (lang === "en") return path;
    if (path === "/") return "/ro";
    if (path.startsWith("/#")) return `/ro${path.slice(1)}`;
    return `/ro${path}`;
  };

  return { lang, t, to };
};
