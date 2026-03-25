"use client";
import { motion } from "framer-motion";
import { SKILLS, CERTIFICATIONS } from "@/lib/data";

const CATEGORY_ICONS: Record<string, string> = {
  Frontend: "🎨",
  Backend: "⚙️",
  Database: "🗄️",
  Tools: "🛠️",
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 80%, rgba(124,58,237,0.06) 0%, transparent 60%)",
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
            Technical Stack
          </span>
          <h2 className="section-title text-white">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
        </motion.div>

        {/* Skill grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {Object.entries(SKILLS).map(([category, skills], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1, duration: 0.6 }}
              className="p-6 rounded-2xl"
              style={{
                background: "rgba(124,58,237,0.05)",
                border: "1px solid rgba(139,92,246,0.18)",
              }}
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="text-xl">{CATEGORY_ICONS[category]}</span>
                <h3
                  className="text-white font-bold"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.1 + si * 0.05 }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="px-3.5 py-1.5 rounded-xl text-sm font-medium cursor-default transition-all duration-200"
                    style={{
                      background: "rgba(124,58,237,0.12)",
                      border: "1px solid rgba(139,92,246,0.25)",
                      color: "#c4b5fd",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = "rgba(124,58,237,0.3)";
                      el.style.borderColor = "rgba(139,92,246,0.6)";
                      el.style.boxShadow = "0 0 16px rgba(124,58,237,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = "rgba(124,58,237,0.12)";
                      el.style.borderColor = "rgba(139,92,246,0.25)";
                      el.style.boxShadow = "none";
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3
            className="text-white font-bold text-2xl mb-6 text-center"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Certifications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.04 }}
                className="p-4 rounded-xl text-center"
                style={{
                  background: "rgba(124,58,237,0.07)",
                  border: "1px solid rgba(139,92,246,0.2)",
                }}
              >
                <div className="text-2xl mb-2">🏆</div>
                <div
                  className="text-white text-sm font-semibold mb-1"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {cert.name}
                </div>
                <div
                  className="text-purple-400 text-xs"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  {cert.issuer}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
