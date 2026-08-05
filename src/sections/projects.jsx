import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/Projects";
import { fadeUp, staggerContainer } from "../animations/variants";

const Projects = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="projects" className="relative py-32 px-6 bg-[#050816]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto"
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
          className="flex flex-col md:flex-row gap-3 h-[500px]"
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              onMouseEnter={() => setActive(i)}
              animate={{ flex: active === i ? 4 : 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 bg-white/5"
            >
              {/* Background placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20" />

              {/* Collapsed label (vertical text) */}
              {active !== i && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-gray-400 text-sm tracking-widest [writing-mode:vertical-rl] rotate-180">
                    {project.name}
                  </span>
                </div>
              )}

              {/* Expanded content */}
              {active === i && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="absolute inset-0 flex flex-col justify-end p-6"
                >
                  <div className="w-full h-full absolute inset-0 flex items-center justify-center text-gray-500 text-xs border-b border-white/10">
                    {project.image}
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
                    <a
                      href={project.link}
                      className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      View Project →
                    </a>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;