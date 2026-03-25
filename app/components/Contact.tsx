"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { HERO } from "@/lib/data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 4000);
  };

  const inputStyle: React.CSSProperties = {
    background: "rgba(124,58,237,0.06)",
    border: "1px solid rgba(139,92,246,0.2)",
    color: "#f0f0f5",
    fontFamily: "DM Sans, sans-serif",
    borderRadius: "12px",
    padding: "12px 16px",
    width: "100%",
    fontSize: "14px",
    transition: "all 0.2s",
  };

  return (
    <section id="contact" className="py-28 px-6 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 100%, rgba(124,58,237,0.08) 0%, transparent 60%)",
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
            Get In Touch
          </span>
          <h2 className="section-title text-white">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="text-gray-400 text-lg leading-relaxed mb-8"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Open to full-stack developer roles, training collaborations, and freelance projects. Let&apos;s build
              something great together.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Mail, label: "Email", value: HERO.email, href: `mailto:${HERO.email}` },
                { icon: MapPin, label: "Location", value: HERO.location, href: "#" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 p-4 rounded-xl group transition-all duration-300"
                  style={{
                    background: "rgba(124,58,237,0.06)",
                    border: "1px solid rgba(139,92,246,0.15)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(139,92,246,0.4)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(139,92,246,0.15)")}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(124,58,237,0.2)" }}
                  >
                    <Icon size={16} className="text-purple-400" />
                  </div>
                  <div>
                    <div
                      className="text-xs text-gray-500 mb-0.5"
                      style={{ fontFamily: "DM Sans, sans-serif" }}
                    >
                      {label}
                    </div>
                    <div
                      className="text-white text-sm group-hover:text-purple-300 transition-colors"
                      style={{ fontFamily: "DM Sans, sans-serif" }}
                    >
                      {value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex gap-4">
              {[
                { href: HERO.github, icon: Github, label: "GitHub" },
                { href: HERO.linkedin, icon: Linkedin, label: "LinkedIn" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-gray-300 transition-all duration-300"
                  style={{
                    background: "rgba(124,58,237,0.08)",
                    border: "1px solid rgba(139,92,246,0.2)",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#c4b5fd";
                    e.currentTarget.style.borderColor = "rgba(139,92,246,0.5)";
                    e.currentTarget.style.boxShadow = "0 0 20px rgba(124,58,237,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#d1d5db";
                    e.currentTarget.style.borderColor = "rgba(139,92,246,0.2)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <Icon size={15} /> {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  className="block text-xs text-gray-400 mb-1.5"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  style={inputStyle}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label
                  className="block text-xs text-gray-400 mb-1.5"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  style={inputStyle}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <label
                  className="block text-xs text-gray-400 mb-1.5"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                >
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  style={{ ...inputStyle, resize: "vertical" }}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold text-sm transition-all duration-300 disabled:opacity-60"
                style={{
                  background: "linear-gradient(135deg, #7C3AED, #8B5CF6)",
                  boxShadow: "0 0 30px rgba(124,58,237,0.4)",
                  fontFamily: "DM Sans, sans-serif",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow = "0 0 60px rgba(124,58,237,0.7)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.boxShadow = "0 0 30px rgba(124,58,237,0.4)")
                }
              >
                {status === "sending" ? (
                  "Sending..."
                ) : status === "sent" ? (
                  "✓ Message Sent!"
                ) : status === "error" ? (
                  "Error — try again"
                ) : (
                  <>
                    <Send size={14} /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
