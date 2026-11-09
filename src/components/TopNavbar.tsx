import React from "react";

const NAV_ITEMS = [
  { href: "#hero", label: "Início" },
  { href: "#projects", label: "Projetos" },
  { href: "#experience", label: "Carreira & AWS" },
  { href: "#expertise", label: "Competências" },
  { href: "#education", label: "Formação" },
  { href: "#contact", label: "Contato" },
] as const;

const NavLink = ({ href, label }: { href: string; label: string }) => {
  return (
    <a
      href={href}
      className="text-gray-500 transition-colors duration-200 hover:text-black"
    >
      {label}
    </a>
  );
};

export const TopNavbar = () => {
  return (
    <header className="fixed top-5 left-1/2 z-50 hidden -translate-x-1/2 md:flex">
      <nav className="flex items-center gap-6 rounded-full border border-gray-200/90 bg-white/85 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-gray-600 shadow-sm backdrop-blur-md">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} href={item.href} label={item.label} />
        ))}
      </nav>
    </header>
  );
};
