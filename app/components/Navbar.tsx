"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div
        className="max-w-6xl mx-auto flex items-center justify-between rounded-2xl px-6 py-3 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(11,11,15,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          border: scrolled ? "1px solid rgba(139,92,246,0.15)" : "1px solid transparent",
          boxShadow: scrolled ? "0 8px 32px rgba(124,58,237,0.1)" : "none",
        }}
      >
        {/* Logo */}
        <a href="#hero" className="font-bold text-lg tracking-tight" style={{ fontFamily: "Syne, sans-serif" }}>
          <span className="gradient-text">IN</span>
          <span className="text-white/80">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-gray-400 hover:text-purple-300 transition-colors duration-200 relative group"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-purple-500 group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, #7C3AED, #8B5CF6)",
            boxShadow: "0 0 20px rgba(124,58,237,0.3)",
            fontFamily: "DM Sans, sans-serif",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 40px rgba(124,58,237,0.6)")}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 20px rgba(124,58,237,0.3)")}
        >
          Hire Me
        </a>

        {/* Mobile menu btn */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-400 hover:text-white transition-colors"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 max-w-6xl mx-auto rounded-2xl p-6"
            style={{
              background: "rgba(11,11,15,0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(139,92,246,0.2)",
            }}
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-gray-300 hover:text-purple-300 transition-colors border-b border-white/5 last:border-0"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
