import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { profile } from "../data/profile";

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 bg-[#050816] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gray-500 text-sm"
        >
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </motion.p>

        <div className="flex gap-5">
          <a href={profile.github} className="text-gray-400 hover:text-white transition-colors">
            <FaGithub />
          </a>
          <a href={profile.linkedin} className="text-gray-400 hover:text-white transition-colors">
            <FaLinkedin />
          </a>
          <a href={`mailto:${profile.email}`} className="text-gray-400 hover:text-white transition-colors">
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;