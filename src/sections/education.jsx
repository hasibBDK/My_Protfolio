import { motion } from "framer-motion";
import { FaGraduationCap, FaMapMarkerAlt } from "react-icons/fa";
import { education } from "../data/education";
import { fadeUp, staggerContainer } from "../animations/variants";

const Education = () => {
  return (
    <section id="education" className="relative py-32 px-6 bg-[#050816]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-3xl mx-auto"
      >
        <motion.p
          variants={fadeUp}
          className="text-sm tracking-[0.3em] uppercase text-gray-400 mb-4 text-center"
        >
          Education
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="text-3xl md:text-5xl font-bold text-white mb-12 text-center"
        >
          Academic Background
        </motion.h2>

        <div className="space-y-6">
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              variants={fadeUp}
              className="flex gap-4 bg-white/5 border border-white/10 rounded-xl p-6 hover:border-purple-400/30 transition-colors"
            >
              {/* Icon */}
              <div className="shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                <FaGraduationCap className="text-purple-400 text-xl" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-2">
                  <FaMapMarkerAlt className="text-[10px]" />
                  {edu.location}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="text-white font-semibold text-lg">
                    {edu.link ? (
                      <a
                        href={edu.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-purple-400 transition-colors underline decoration-purple-400/40 underline-offset-4"
                      >
                        {edu.institution}
                      </a>
                    ) : (
                      edu.institution
                    )}
                  </h3>

                  <span className="text-sm text-gray-500">
                    {edu.duration}
                  </span>
                </div>

                <p className="text-gray-300 text-sm mb-1">
                  {edu.degree}
                </p>

                <p className="text-purple-400 text-sm font-medium">
                  {edu.grade}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Education;