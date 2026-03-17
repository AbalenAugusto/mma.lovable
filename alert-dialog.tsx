import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search } from "lucide-react";

const navLinks = [
  { label: "ATLETAS", href: "/atletas" },
  { label: "ESTILOS", href: "/artes-marciais" },
];

const navLinksRight = [
  { label: "UFC", href: "/ufc" },
  { label: "SOBRE NÓS", href: "/sobre" },
];

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false);
  const location = useLocation();

  const linkClass = (href: string) =>
    `font-heading text-sm sm:text-lg font-bold uppercase tracking-wide transition-all duration-300 relative hover:text-gold ${
      location.pathname.startsWith(href)
        ? "text-gold after:absolute after:bottom-[-8px] after:left-0 after:right-0 after:h-[3px] after:bg-gold"
        : "text-foreground"
    }`;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <div
        className="rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)] transition-all duration-300"
        style={{
          background: "linear-gradient(180deg, hsl(0 72% 30%) 0%, hsl(0 72% 18%) 100%)",
        }}
      >
        <div className="px-4 sm:px-8 flex items-center justify-center gap-4 sm:gap-8 h-[56px] sm:h-[64px]">
          {/* Left links - hidden on mobile when nav closed */}
          <div className={`items-center gap-4 sm:gap-8 ${navOpen ? 'flex' : 'hidden sm:flex'}`}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setNavOpen(false)}
                className={linkClass(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Center logo - always visible, toggles mobile nav */}
          <Link
            to="/"
            onClick={() => setNavOpen(false)}
            className="mx-1 sm:mx-3 w-[70px] sm:w-[80px] h-[40px] sm:h-[48px] bg-white/10 rounded-lg flex items-center justify-center shrink-0"
          >
            <span className="font-heading text-sm font-black">
              <span className="text-primary">M</span>
              <span className="text-foreground">M</span>
              <span className="text-gold">A</span>
            </span>
          </Link>

          {/* Right links - hidden on mobile when nav closed */}
          <div className={`items-center gap-4 sm:gap-8 ${navOpen ? 'flex' : 'hidden sm:flex'}`}>
            {navLinksRight.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setNavOpen(false)}
                className={linkClass(link.href)}
              >
                {link.label}
              </Link>
            ))}

            <button className="text-foreground/60 hover:text-foreground transition-colors">
              <Search size={20} />
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden text-foreground ml-1"
            onClick={() => setNavOpen(!navOpen)}
          >
            <div className="flex flex-col gap-1">
              <span className={`block w-5 h-0.5 bg-foreground transition-transform ${navOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`block w-5 h-0.5 bg-foreground transition-opacity ${navOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-foreground transition-transform ${navOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
