"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/content";
import { Code2, Database, Layout, Terminal, Cpu, Wand2 } from "lucide-react";

const categories = [
  { 
    name: "Frontend", 
    icon: Layout, 
    skills: ["React.js", "Tailwind CSS", "HTML", "CSS"],
    color: "from-[#6366f1] to-[#8b5cf6]"
  },
  { 
    name: "Backend", 
    icon: Terminal, 
    skills: ["Node.js", "Express.js", "JavaScript", "Python"],
    color: "from-[#ec4899] to-[#f43f5e]"
  },
  { 
    name: "Database", 
    icon: Database, 
    skills: ["MongoDB", "MySQL", "Firebase", "Supabase"],
    color: "from-[#10b981] to-[#34d399]"
  },
  { 
    name: "Tools & AI", 
    icon: Cpu, 
    skills: ["Git", "REST APIs", "Gemini AI", "Figma"],
    color: "from-[#f59e0b] to-[#fbbf24]"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute inset-0 bg-dots" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-[#6366f1]/10 rounded-full blur-[100px]" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#6366f1] font-medium mb-4 block">SKILLS</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Technologies I Use</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}>
                <category.icon className="text-white" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{category.name}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 glass rounded-lg text-xs text-[#9ca3af]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass rounded-xl p-4"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-medium">{skill.name}</span>
                <span className="text-sm text-[#6366f1]">{skill.level}%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + index * 0.05 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899]"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
