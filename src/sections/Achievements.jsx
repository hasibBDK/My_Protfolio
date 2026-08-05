import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { achievements } from "../data/achievements";
import { fadeUp, staggerContainer } from "../animations/variants";

const Counter = ({ value }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const numericValue = parseInt(value.replace(/\D/g, "")) || 0;
  const suffix = value.replace(/[0-9]/g, "");

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 1500 });

  useEffect(() => {
    if (isInView) motionValue.set(numericValue);
  }, [isInView, numericValue, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) ref.current.textContent = Math.floor(latest) + suffix;
    });
  }, [springValue, suffix]);

  return <span ref={ref}>0{suffix}</span>;
};

const Achievements = () => {
  return (
    <section id="achievements" className="relative py-32 px-6 bg-[#050816]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
      >
        {achievements.map((item) => (
          <motion.div key={item.id} variants={fadeUp}>
            <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
              <Counter value={item.stat} />
            </p>
            <p className="text-gray-400 text-sm">{item.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Achievements;