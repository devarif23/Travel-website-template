
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../assets/header.svg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/", active: true },
    { name: "Packages", href: "#packages" },
    { name: "Testimonial", href: "#testimonial" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="w-full bg-white">
      <div className="max-w-292.5 mx-auto px-4">

        <nav className="flex items-center justify-between py-5">

          {/* Logo */}
          <a href="/" className="shrink-0">
            <img
              src={logo}
              alt="Hero Travel"
              className="w-50 md:w-60 h-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`text-[15px] font-medium transition-colors duration-300 ${link.active
                      ? "text-[#FF5400]"
                      : "text-[#424247] hover:text-[#FF5400]"
                    }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[#131318] hover:text-[#FF5400] transition-colors"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X size={27} />
            ) : (
              <Menu size={27} />
            )}
          </button>

        </nav>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen
              ? "max-h-80 opacity-100 pb-5"
              : "max-h-0 opacity-0"
            }`}
        >
          <ul className="flex flex-col gap-1 border-t border-gray-100 pt-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-[15px] font-medium transition-colors ${link.active
                      ? "bg-orange-50 text-[#FF5400]"
                      : "text-[#424247] hover:bg-orange-50 hover:text-[#FF5400]"
                    }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </header>
  );
};

export default Header;
