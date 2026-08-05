import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", moveCursor);

    const hoverables = document.querySelectorAll("a, button");
    const handleEnter = () => setHovering(true);
    const handleLeave = () => setHovering(false);

    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      hoverables.forEach((el) => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, []);

  return (
    <motion.div
      animate={{
        x: position.x - (hovering ? 20 : 8),
        y: position.y - (hovering ? 20 : 8),
        width: hovering ? 40 : 16,
        height: hovering ? 40 : 16,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.5 }}
      className="fixed top-0 left-0 rounded-full border border-purple-400/70 bg-purple-400/10 pointer-events-none z-[100] hidden md:block"
    />
  );
};

export default CustomCursor;