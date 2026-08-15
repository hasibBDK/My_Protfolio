import { motion } from "framer-motion";
import { techCategories } from "../data/Techstack";
import { fadeUp, staggerContainer } from "../animations/variants";

const TechStack = () => {
  return (
    <section id="techstack" className="relative py-32 px-6 bg-[#050816]">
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
          Tech Stack
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="text-3xl md:text-5xl font-bold text-white mb-12 text-center"
        >
          Tools I Use
        </motion.h2>

        <div className="space-y-10">
          {techCategories.map((cat) => (
            <div key={cat.category}>
              <motion.h3
                variants={fadeUp}
                className="text-gray-300 text-sm uppercase tracking-widest mb-4 text-center md:text-left"
              >
                {cat.category}
              </motion.h3>

              <div className="flex flex-wrap justify-center md:justify-start gap-4">
                {cat.items.map((item) =>
                  item.link ? (
                    <motion.a
                      key={item.name}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      variants={fadeUp}
                      whileHover={{ y: -6, scale: 1.05 }}
                      className="flex flex-col items-center gap-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 hover:border-purple-400/40 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <item.icon className="text-purple-400 text-lg" />
                        <span className="text-gray-300 text-sm">{item.name}</span>
                      </div>
                      {item.subtitle && (
                        <span className="text-gray-500 text-xs">{item.subtitle}</span>
                      )}
                    </motion.a>
                  ) : (
                    <motion.div
                      key={item.name}
                      variants={fadeUp}
                      whileHover={{ y: -6, scale: 1.05 }}
                      className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-3"
                    >
                      <item.icon className="text-purple-400 text-lg" />
                      <span className="text-gray-300 text-sm">{item.name}</span>
                    </motion.div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default TechStack;