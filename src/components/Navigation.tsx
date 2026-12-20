import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

interface NavigationProps {
  scrollY: number;
}

const navItems = [
  { name: "Highlights", href: "#about" },
  { name: "Career", href: "#career" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const Navigation = ({ scrollY }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 transition-colors duration-300 ${
        scrollY > 20 || isOpen ? "bg-white/90 backdrop-blur border-b border-border" : ""
      }`}
    >
      <div className="container-max">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" className="font-bold text-text">
            엄진하 <span className="text-muted font-normal">· Mobile App Developer</span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="text-sm text-subtle hover:text-accent transition-colors">
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile */}
          <button className="md:hidden text-subtle" onClick={() => setIsOpen(!isOpen)} aria-label="메뉴">
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block py-3 text-subtle hover:text-accent transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
