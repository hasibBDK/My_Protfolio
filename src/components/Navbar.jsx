import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { useActiveSection } from "../hooks/useActiveSection";

const navLinks = [
  { name: "Intro", href: "#home" },
  { name: "Education", href: "#education" },
  { name: "Research", href: "#research" },
  { name: "Projects", href: "#projects" },
  { name: "Tech Stack", href: "#techstack" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const activeSection = useActiveSection(
    navLinks.map((link) => link.href.replace("#", ""))
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050816]/80 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-center px-6 py-4">
        {/* Desktop Navbar */}
        <ul className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-2">
          {navLinks.map((link) => {
            const isActive =
              activeSection === link.href.replace("#", "");

            return (
              <li key={link.name} className="relative">
                <a
                  href={link.href}
                  className={`relative z-10 block px-4 py-2 text-sm rounded-full transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.name}
                </a>

                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-xl absolute right-6"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            className="md:hidden overflow-hidden bg-[#050816]/95 backdrop-blur-md border-t border-white/10"
          >
            {navLinks.map((link) => (
              <li
                key={link.name}
                className="border-b border-white/5"
              >
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block px-6 py-4 text-gray-300 hover:text-white text-sm tracking-wide"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;