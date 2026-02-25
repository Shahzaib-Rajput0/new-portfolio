"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/content";
import { Briefcase, Calendar, ArrowRight } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute inset-0 bg-dots" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#ec4899]/10 rounded-full blur-[100px]" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#6366f1] font-medium mb-4 block">EXPERIENCE</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">My Journey</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#6366f1] via-[#8b5cf6] to-[#ec4899]" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-6 md:left-1/2 w-4 h-4 -translate-x-1/2">
                  <div className="w-4 h-4 bg-[#6366f1] rounded-full border-4 border-[#0a0a0f] z-10" />
                  <div className="absolute inset-0 bg-[#6366f1] rounded-full animate-ping opacity-30" />
                </div>

                <div className={`ml-16 md:ml-0 md:w-[45%] ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="glass-card rounded-2xl p-6 group cursor-default"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6366f1]/20 to-[#ec4899]/10 flex items-center justify-center flex-shrink-0">
                        <Briefcase className="text-[#6366f1]" size={24} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-white group-hover:text-[#6366f1] transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-[#6366f1] font-medium">{exp.company}</p>
                        <div className="flex items-center gap-2 text-sm text-[#6b7280] mt-1">
                          <Calendar size={14} />
                          <span>{exp.period}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-[#9ca3af] leading-relaxed">{exp.description}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
