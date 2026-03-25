"use client";
import { motion } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";
import { MapPin, Calendar } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(124,58,237,0.05) 0%, transparent 60%)",
        }}
      />
      <div className="max-w-4xl mx-auto relative">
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
            Career Journey
          </span>
          <h2 className="section-title text-white">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, rgba(124,58,237,0.6), rgba(124,58,237,0.1))" }}
          />

          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className={`relative flex gap-6 mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div
                className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 z-10"
                style={{
                  background: exp.color,
                  borderColor: exp.color,
                  boxShadow: `0 0 16px ${exp.color}80`,
                  top: "28px",
                }}
              />

              {/* Spacer for desktop alternating layout */}
              <div className="hidden md:block flex-1" />

              {/* Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex-1 ml-12 md:ml-0 p-6 rounded-2xl transition-all duration-300 glow-box-hover"
                style={{
                  background: "rgba(124,58,237,0.06)",
                  border: "1px solid rgba(139,92,246,0.2)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3
                      className="text-white font-bold text-lg"
                      style={{ fontFamily: "Syne, sans-serif" }}
                    >
                      {exp.role}
                    </h3>
                    <p className="text-purple-400 font-medium text-sm" style={{ fontFamily: "DM Sans, sans-serif" }}>
                      {exp.company}
                    </p>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{
                      background: `${exp.color}20`,
                      color: exp.color,
                      border: `1px solid ${exp.color}40`,
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                <div
                  className="flex items-center gap-1 text-gray-500 text-xs mb-4"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  <MapPin size={11} />
                  {exp.location}
                </div>

                <ul className="space-y-2">
                  {exp.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex gap-2 text-gray-400 text-sm leading-relaxed"
                      style={{ fontFamily: "DM Sans, sans-serif" }}
                    >
                      <span className="text-purple-500 mt-0.5 shrink-0">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
