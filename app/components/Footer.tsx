"use client";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { HERO } from "@/lib/data";

export default function Footer() {
  return (
    <footer
      className="py-10 px-6 text-center"
      style={{ borderTop: "1px solid rgba(139,92,246,0.12)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span
          className="text-2xl font-extrabold gradient-text"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          IN.
        </span>

        <p
          className="text-gray-600 text-sm flex items-center gap-1"
          style={{ fontFamily: "DM Sans, sans-serif" }}
        >
          Built with <Heart size={12} className="text-purple-500" fill="currentColor" /> by Infant Namitha A
        </p>

        <div className="flex items-center gap-4">
          {[
            { href: HERO.github, icon: Github },
            { href: HERO.linkedin, icon: Linkedin },
            { href: `mailto:${HERO.email}`, icon: Mail },
          ].map(({ href, icon: Icon }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-purple-400 transition-colors"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
