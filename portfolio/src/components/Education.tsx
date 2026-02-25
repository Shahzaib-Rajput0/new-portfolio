"use client";

import { motion } from "framer-motion";
import { education } from "@/data/content";
import { GraduationCap, Award, Calendar, University } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#ec4899]/10 rounded-full blur-[100px]" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#6366f1] font-medium mb-4 block">EDUCATION</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Academic Background</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.02, y: -5 }}
          className="glass-card rounded-3xl p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#6366f1]/20 to-transparent rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#ec4899] flex items-center justify-center flex-shrink-0">
                <GraduationCap className="text-white w-10 h-10" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-white mb-2">
                  {education.degree}
                </h3>
                <div className="flex items-center gap-2 text-[#6366f1] text-lg mb-4">
                  <University size={18} />
                  <span>{education.university}</span>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-[#9ca3af]">
                    <Calendar size={16} className="text-[#ec4899]" />
                    <span>{education.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#9ca3af]">
                    <Award size={16} className="text-[#f59e0b]" />
                    <span>GPA: {education.gpa}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
