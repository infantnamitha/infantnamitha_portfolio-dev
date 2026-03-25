"use client";
import { motion } from "framer-motion";
import { ABOUT } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span
            className="text-xs uppercase tracking-widest text-purple-400 mb-3 block"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            Who I Am
          </span>
          <h2 className="section-title text-white">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="text-gray-300 text-lg leading-relaxed mb-6"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              {ABOUT.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              {["B.Sc. Information Technology", "Fatima College", "2021–2024", "75%"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-xl text-xs text-purple-300"
                  style={{
                    background: "rgba(124,58,237,0.1)",
                    border: "1px solid rgba(139,92,246,0.25)",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — highlight cards */}
          <div className="grid grid-cols-2 gap-4">
            {ABOUT.highlights.map((h, i) => (
              <motion.div
                key={h.label}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ scale: 1.04, y: -4 }}
                className="p-5 rounded-2xl cursor-default transition-all duration-300 glow-box-hover"
                style={{
                  background: "rgba(124,58,237,0.06)",
                  border: "1px solid rgba(139,92,246,0.18)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                }}
              >
                <div className="text-3xl mb-3">{h.icon}</div>
                <div
                  className="text-sm font-semibold text-purple-300 mb-1"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {h.label}
                </div>
                <div
                  className="text-xs text-gray-400 leading-relaxed"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  {h.value}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
