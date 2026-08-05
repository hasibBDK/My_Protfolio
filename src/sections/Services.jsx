import { motion } from "framer-motion";
import { services } from "../data/Services";
import { fadeUp, staggerContainer } from "../animations/variants";

const Services = () => {
  return (
    <section id="services" className="relative py-32 px-6 bg-[#050816]">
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
          Services
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="text-3xl md:text-5xl font-bold text-white mb-12 text-center"
        >
          What I Offer
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 transition-colors hover:border-purple-400/30"
            >
              <h3 className="text-white text-lg font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Services;