"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/content";
import { Github, Linkedin, Mail, Heart, Sparkles } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 relative">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-[#6366f1] to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6366f1] to-[#ec4899] flex items-center justify-center">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <div>
              <p className="text-white font-medium">{personalInfo.name}</p>
              <p className="text-sm text-[#6b7280]">{personalInfo.title}</p>
            </div>
          </motion.div>

          <nav className="flex items-center gap-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -2 }}
                className="px-3 py-2 text-[#9ca3af] hover:text-white text-sm transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: `https://${personalInfo.github}` },
              { icon: Linkedin, href: `https://${personalInfo.linkedin}` },
              { icon: Mail, href: `mailto:${personalInfo.email}` }
            ].map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -3 }}
                className="w-10 h-10 glass rounded-full flex items-center justify-center text-[#9ca3af] hover:text-white hover:bg-white/10 transition-all"
              >
                <item.icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-sm text-[#6b7280] flex items-center justify-center gap-2">
            Made with 
            <Heart className="w-4 h-4 text-[#ec4899] fill-[#ec4899]" /> 
            by <span className="text-white">{personalInfo.name}</span>
            <span className="mx-2">•</span>
            © {currentYear} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
