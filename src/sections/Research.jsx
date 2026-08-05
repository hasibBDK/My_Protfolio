import { useState } from "react";
import { motion } from "framer-motion";
import { research } from "../data/Research";
import { fadeUp, staggerContainer } from "../animations/variants";

const Research = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="research" className="relative py-32 px-6 bg-[#050816]">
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
          Research
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="text-3xl md:text-5xl font-bold text-white mb-12 text-center"
        >
          What I'm Working On
        </motion.h2>

        <div className="space-y-3">
          {research.map((item, i) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              onClick={() => setActive(active === i ? -1 : i)}
              className="border border-white/10 rounded-xl overflow-hidden cursor-pointer bg-white/5"
            >
              <div className="flex items-center justify-between px-6 py-5">
                <div>
                  <h3 className="text-white font-semibold text-lg">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {item.role} · {item.duration}
                  </p>
                </div>
                <motion.span
                  animate={{ rotate: active === i ? 45 : 0 }}
                  className="text-purple-400 text-2xl shrink-0 ml-4"
                >
                  +
                </motion.span>
              </div>

              <motion.div
                animate={{
                  height: active === i ? "auto" : 0,
                  opacity: active === i ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Research;