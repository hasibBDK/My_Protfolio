import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { projects } from "../data/projects";
import { fadeUp, staggerContainer } from "../animations/variants";

const Projects = () => {
  const [active, setActive] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (isHovering) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % projects.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isHovering]);

  const goPrev = () => {
    setActive((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goNext = () => {
    setActive((prev) => (prev + 1) % projects.length);
  };

  return (
    <section id="projects" className="relative py-32 px-6 bg-[#050816]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto"
      >
        <motion.p
          variants={fadeUp}
          className="text-sm tracking-[0.3em] uppercase text-gray-400 mb-4 text-center"
        >
          Projects
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="text-3xl md:text-5xl font-bold text-white mb-12 text-center"
        >
          Selected Work
        </motion.h2>

        <motion.div
          variants={fadeUp}
          className="relative flex flex-col md:flex-row gap-3 h-[500px]"
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              onMouseEnter={() => {
                setIsHovering(true);
                setActive(i);
              }}
              onMouseLeave={() => setIsHovering(false)}
              animate={{ flex: active === i ? 4 : 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 bg-white/5"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20" />

              {active !== i && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-gray-400 text-sm tracking-widest [writing-mode:vertical-rl] rotate-180">
                    {project.name}
                  </span>
                </div>
              )}

              {active === i && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="absolute inset-0 flex flex-col justify-end p-6"
                >
                  <div className="absolute inset-0">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover opacity-40"
                    />
                  </div>

                  <div className="relative z-10 bg-[#050816]/70 backdrop-blur-md rounded-xl p-4">
                    <h3 className="text-white text-xl font-semibold mb-2">
                      {project.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-2 py-1 rounded-full bg-white/10 text-gray-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:opacity-90 transition-opacity"
                        >
                          Live Demo →
                        </a>
                      )}
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm px-4 py-2 rounded-lg border border-white/20 text-gray-300 hover:border-purple-400/50 hover:text-white transition-colors"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}

          {/* Arrow buttons */}
          <button
            onClick={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
          >
            <FaChevronLeft className="text-xs" />
          </button>
          <button
            onClick={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-black/60 transition-colors"
          >
            <FaChevronRight className="text-xs" />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;