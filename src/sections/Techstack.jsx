import { motion } from "framer-motion";
import { techStack } from "../data/Techstack";
import { fadeUp, staggerContainer } from "../animations/variants";

const TechStack = () => {
  return (
    <section id="techstack" className="relative py-32 px-6 bg-[#050816]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.p
          variants={fadeUp}
          className="text-sm tracking-[0.3em] uppercase text-gray-400 mb-4"
        >
          Tech Stack
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="text-3xl md:text-5xl font-bold text-white mb-12"
        >
          Tools I Use
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-4">
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.05 }}
              className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-3"
            >
              <tech.icon className="text-purple-400 text-lg" />
              <span className="text-gray-300 text-sm">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default TechStack;