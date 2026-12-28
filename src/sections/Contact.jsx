import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";
import { profile } from "../data/profile";
import { fadeUp, staggerContainer } from "../animations/variants";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for the current field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    // Hide the message when user starts typing again
    if (submitted) {
      setSubmitted(false);
    }
  };

  // Validate form
  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Open the visitor's email app with the message ready to send
      const subject = encodeURIComponent(
        `Portfolio message from ${form.name.trim()}`
      );
      const body = encodeURIComponent(
        `${form.message.trim()}\n\nFrom: ${form.name.trim()}\nEmail: ${form.email.trim()}`.replace(/\r?\n/g, "\r\n")
      );

      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

      // Keep the form filled in, in case no email app opens
      setSubmitted(true);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-32 px-6 bg-[#050816]"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-5xl mx-auto"
      >
        {/* Section Heading */}
        <motion.p
          variants={fadeUp}
          className="text-sm tracking-[0.3em] uppercase text-gray-400 mb-4 text-center"
        >
          Contact
        </motion.p>

        <motion.h2
          variants={fadeUp}
          className="text-3xl md:text-5xl font-bold text-white mb-12 text-center"
        >
          Let's Connect
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 bg-white/5 border border-white/10 rounded-2xl p-8 md:p-10">
          {/* ==================== LEFT: CONTACT INFO ==================== */}
          <motion.div
            variants={fadeUp}
            className="border-l-2 border-purple-400/30 pl-6 flex flex-col gap-5"
          >
            {/* Email */}
            <div>
              <p className="text-white font-semibold text-sm mb-1 flex items-center gap-2">
                <FaEnvelope className="text-purple-400" />
                Email
              </p>

              <p className="text-gray-400 text-sm break-all">
                {profile.email}
              </p>
            </div>

            {/* WhatsApp */}
            <div>
              <p className="text-white font-semibold text-sm mb-1 flex items-center gap-2">
                <FaWhatsapp className="text-purple-400" />
                WhatsApp
              </p>

              <p className="text-gray-400 text-sm">
                {profile.whatsapp}
              </p>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-white font-semibold text-sm mb-2">
                Social Links
              </p>

              <div className="flex flex-col gap-2">
                {/* LinkedIn */}
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
                >
                  <FaLinkedin />
                  LinkedIn
                </a>

                {/* Facebook */}
                <a
                  href={profile.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
                >
                  <FaFacebook />
                  Facebook
                </a>

                {/* GitHub */}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
                >
                  <FaGithub />
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>

          {/* ==================== RIGHT: CONTACT FORM ==================== */}
          <motion.form
            variants={fadeUp}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <p className="text-gray-400 text-sm mb-2">
              Reach Out
            </p>

            {/* Name */}
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 transition-colors"
              />

              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-xs mt-1"
                >
                  {errors.name}
                </motion.p>
              )}
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 transition-colors"
              />

              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-xs mt-1"
                >
                  {errors.email}
                </motion.p>
              )}
            </div>

            {/* Message */}
            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 transition-colors resize-none"
              />

              {errors.message && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-xs mt-1"
                >
                  {errors.message}
                </motion.p>
              )}
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium hover:opacity-90 transition-opacity"
            >
              Send Message
            </motion.button>

            {/* Next step message */}
            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-green-400 text-sm text-center"
              >
                Your email app should open now. Press send there to finish. If
                it doesn't open, email me at {profile.email}
              </motion.p>
            )}
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;