"use client";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.06) 0%, transparent 60%)",
        }}
      />
      <div className="max-w-6xl mx-auto relative">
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
            What I've Built
          </span>
          <h2 className="section-title text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="group relative flex flex-col rounded-2xl overflow-hidden transition-all duration-400"
              style={{
                background: "rgba(11,11,15,0.8)",
                border: "1px solid rgba(139,92,246,0.18)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
              }}
            >
              {/* Top gradient bar */}
              <div
                className="h-1 w-full transition-all duration-500 group-hover:h-1.5"
                style={{
                  background: `linear-gradient(90deg, ${p.accent}80, ${p.accent}, ${p.accent}80)`,
                }}
              />

              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ boxShadow: `0 0 60px ${p.accent}30, inset 0 0 60px ${p.accent}05` }}
              />

              <div className="p-6 flex flex-col flex-1">
                {/* Title */}
                <h3
                  className="text-white font-bold text-xl mb-3 group-hover:text-purple-200 transition-colors"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {p.title}
                </h3>

                {/* Description */}
                <p
                  className="text-gray-400 text-sm leading-relaxed flex-1 mb-5"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  {p.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium"
                      style={{
                        background: `${p.accent}15`,
                        color: p.accent,
                        border: `1px solid ${p.accent}30`,
                        fontFamily: "DM Sans, sans-serif",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white transition-all duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${p.accent}80, ${p.accent})`,
                      fontFamily: "DM Sans, sans-serif",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.boxShadow = `0 0 20px ${p.accent}60`)
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                  >
                    <Github size={13} /> GitHub
                  </a>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-300"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#9ca3af",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
                  >
                    <ExternalLink size={13} /> Live
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
