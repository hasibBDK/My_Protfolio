import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHome, FaUser, FaCode, FaFolder, FaEnvelope } from "react-icons/fa";

const commands = [
  { name: "Home", href: "#home", icon: <FaHome /> },
  { name: "About", href: "#about", icon: <FaUser /> },
  { name: "Skills", href: "#skills", icon: <FaCode /> },
  { name: "Projects", href: "#projects", icon: <FaFolder /> },
  { name: "Contact", href: "#contact", icon: <FaEnvelope /> },
];

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filtered = commands.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (href) => {
    setOpen(false);
    setQuery("");
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-32 px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#0a0f24] border border-white/10 rounded-xl shadow-2xl overflow-hidden"
          >
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search..."
              className="w-full bg-transparent px-5 py-4 text-white placeholder-gray-500 border-b border-white/10 focus:outline-none"
            />

            <div className="max-h-64 overflow-y-auto">
              {filtered.length === 0 && (
                <p className="px-5 py-4 text-gray-500 text-sm">No results found.</p>
              )}
              {filtered.map((cmd) => (
                <button
                  key={cmd.name}
                  onClick={() => handleSelect(cmd.href)}
                  className="w-full flex items-center gap-3 px-5 py-3 text-left text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                >
                  <span className="text-purple-400">{cmd.icon}</span>
                  {cmd.name}
                </button>
              ))}
            </div>

            <div className="px-5 py-2 text-xs text-gray-600 border-t border-white/10">
              Press <kbd className="px-1 bg-white/10 rounded">Esc</kbd> to close
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;