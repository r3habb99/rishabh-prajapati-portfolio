import { useState } from "react";
import { Menu } from "lucide-react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#github", label: "GitHub" },
  { href: "#beyond-code", label: "Beyond Code" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      aria-label="Primary"
      className="fixed top-0 w-full z-50 bg-glass border-b border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex justify-between items-center">
        <a
          href="#home"
          className="text-xl font-bold text-gradient"
          aria-label="Rishabh Prajapati – home"
        >
          RP.dev
        </a>

        <div className="hidden md:flex space-x-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium hover:text-blue-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          className="md:hidden text-slate-200"
          id="menu-btn"
          aria-label="Toggle menu"
          aria-controls="mobile-menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <Menu />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${isMenuOpen ? "" : "hidden"} md:hidden bg-slate-900 border-b border-slate-800 py-4 px-6 space-y-4`}
        id="mobile-menu"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="block text-sm font-medium capitalize"
            onClick={() => setIsMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
