import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import { achievements } from "../data/achievements";
import { fadeUp, staggerContainer } from "../animations/variants";

const AchievementImage = ({ images, title }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  const current = images[index];
  const isPlaceholder = current === "ACHIEVEMENT_IMAGE";

  return (
    <div className="relative w-full h-full">
      <AnimatePresence mode="wait">
        {isPlaceholder ? (
          <div
            key="placeholder"
            className="w-full h-full flex items-center justify-center"
          >
            <span className="text-gray-500 text-xs">{current}</span>
          </div>
        ) : (
          <motion.img
            key={index}
            src={current}
            alt={title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full object-cover rounded-xl"
          />
        )}
      </AnimatePresence>

      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <span
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                i === index ? "bg-purple-400 w-4" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const AchievementDescription = ({ item }) => {
  const [expanded, setExpanded] = useState(false);

  const renderText = (text) => {
    if (!item.highlight) return text;
    return text.split(item.highlight).map((part, idx, arr) => (
      <span key={idx}>
        {part}
        {idx < arr.length - 1 && (
          <span className="text-purple-400 font-semibold">
            {item.highlight}
          </span>
        )}
      </span>
    ));
  };

  return (
    <div>
      <p
        className={`text-gray-400 leading-relaxed transition-all ${
          expanded ? "" : "line-clamp-3"
        }`}
      >
        {renderText(item.description)}
      </p>

      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1.5 text-purple-400 text-sm mt-3 mx-auto md:mx-0 hover:text-purple-300 transition-colors"
      >
        {expanded ? "Show less" : "Show more"}
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <FaChevronDown className="text-xs" />
        </motion.span>
      </button>
    </div>
  );
};

const Achievements = () => {
  return (
    <section id="achievements" className="relative py-32 px-6 bg-[#050816]">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-5xl mx-auto"
      >
        <motion.p
          variants={fadeUp}
          className="text-sm tracking-[0.3em] uppercase text-gray-400 mb-4 text-center"
        >
          Achievements
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="text-3xl md:text-5xl font-bold text-white mb-12 text-center"
        >
          Milestones
        </motion.h2>

        <div className="space-y-8">
          {achievements.map((item, i) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              className={`flex flex-col ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } items-stretch gap-8 bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-400/30 transition-colors`}
            >
              <div className="w-full md:w-2/5 h-full min-h-[280px] flex items-center justify-center shrink-0 p-4">
                <AchievementImage images={item.images} title={item.title} />
              </div>

              <div className="flex-1 px-6 md:px-2 pt-6 md:pt-8 pb-6 text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <AchievementDescription item={item} />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Achievements;