"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/content";
import { MapPin, Mail, Phone, Sparkles, Code, Zap, Heart } from "lucide-react";

const stats = [
  { label: "Projects", value: "5+", icon: Code },
  { label: "Experience", value: "1+ Years", icon: Zap },
  { label: "Happy Clients", value: "3+", icon: Heart }
];

const highlights = [
  "Full-Stack Development",
  "AI Integration",
  "MERN Stack Expert",
  "Clean Code Enthusiast"
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#6366f1]/10 rounded-full blur-[100px]" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#6366f1] font-medium mb-4 block">ABOUT ME</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Get to Know Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1] to-[#ec4899] rounded-3xl blur-2xl opacity-30" />
              <div className="relative glass-card rounded-3xl p-8 aspect-square flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#6366f1] via-[#8b5cf6] to-[#ec4899] flex items-center justify-center animate-pulse-glow">
                  <span className="text-5xl font-bold text-white">SA</span>
                </div>
              </div>
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute -bottom-4 -right-4 glass px-4 py-3 rounded-xl"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="text-[#ec4899]" size={20} />
                  <span className="font-medium">Open to Work</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">
                {personalInfo.title}
              </h3>
              <p className="text-[#9ca3af] leading-relaxed text-lg">
                {personalInfo.summary}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="glass-card rounded-2xl p-4 text-center"
                >
                  <stat.icon className="w-6 h-6 mx-auto mb-2 text-[#6366f1]" />
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-[#6b7280]">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-[#9ca3af]">
                <MapPin size={18} className="text-[#ec4899]" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3 text-[#9ca3af]">
                <Mail size={18} className="text-[#ec4899]" />
                <span>{personalInfo.email}</span>
              </div>
              <div className="flex items-center gap-3 text-[#9ca3af]">
                <Phone size={18} className="text-[#ec4899]" />
                <span>{personalInfo.phone}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {highlights.map((highlight, index) => (
                <motion.span
                  key={highlight}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  className="px-4 py-2 glass rounded-full text-sm text-[#9ca3af]"
                >
                  {highlight}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
