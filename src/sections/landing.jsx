import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { fadeUp, staggerContainer } from "../animations/variants";

const Landing = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050816]"
    >
      {/* Animated mesh / glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[10%] w-[400px] h-[400px] bg-purple-600/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] bg-blue-500/30 rounded-full blur-[120px] animate-pulse" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6"
      >
        <motion.p
          variants={fadeUp}
          className="text-sm tracking-[0.3em] uppercase text-gray-400 mb-4"
        >
          Portfolio
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="text-5xl md:text-7xl font-bold text-white mb-4"
        >
          {profile.name}
        </motion.h1>

        <motion.h2
          variants={fadeUp}
          className="text-xl md:text-2xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-8"
        >
          {profile.title}
        </motion.h2>

        <motion.p variants={fadeUp} className="text-gray-400 max-w-xl mx-auto">
          {profile.bio}
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Landing;