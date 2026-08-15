import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaGithub,
  FaFacebook,
  FaDownload,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { profile } from "../data/profile";
import { fadeUp, staggerContainer } from "../animations/variants";
import myImage from "../assets/images/my_image.jpg";

const Landing = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050816] px-6"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[10%] w-[400px] h-[400px] bg-purple-600/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] bg-blue-500/30 rounded-full blur-[120px] animate-pulse" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl w-full grid md:grid-cols-2 gap-6 items-start"
      >
        {/* Left Side */}
        <div className="text-center md:text-left">
          <motion.p
            variants={fadeUp}
            className="text-sm tracking-[0.3em] uppercase text-gray-400 mb-4"
          >
            Welcome to my portfolio
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-xl md:text-3xl font-bold text-white mb-4 whitespace-nowrap"
          >
            Hey, I'm {profile.name}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-6"
          >
            {profile.title}
          </motion.p>

          {/* Social Links + Download CV */}
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center md:justify-start gap-5 mb-8"
          >
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors text-xl"
            >
              <FaLinkedin />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors text-xl"
            >
              <FaGithub />
            </a>

            <a
              href={profile.facebook || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors text-xl"
            >
              <FaFacebook />
            </a>

            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <FaDownload />
              Download CV
            </a>
          </motion.div>

          {/* Location */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-gray-500"
          >
            <span className="flex items-center gap-1.5">
              <FaMapMarkerAlt className="text-xs" />
              {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Right Side Image */}
        <motion.div
          variants={fadeUp}
          className="flex justify-center md:justify-end"
        >
          <div className="w-56 h-56 md:w-72 md:h-72 aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-500/20">
            <img
              src={myImage}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Landing;