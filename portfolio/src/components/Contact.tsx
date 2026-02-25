"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/content";
import { Mail, Phone, MapPin, Github, Linkedin, Send, ArrowUpRight } from "lucide-react";

const socialLinks = [
  { 
    name: "GitHub", 
    icon: Github, 
    href: `https://${personalInfo.github}`,
    color: "from-[#333] to-[#24292e]"
  },
  { 
    name: "LinkedIn", 
    icon: Linkedin, 
    href: `https://${personalInfo.linkedin}`,
    color: "from-[#0077b5] to-[#0a66c2]"
  },
  { 
    name: "Email", 
    icon: Mail, 
    href: `mailto:${personalInfo.email}`,
    color: "from-[#6366f1] to-[#8b5cf6]"
  }
];

const contactInfo = [
  { 
    icon: Mail, 
    label: "Email", 
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`
  },
  { 
    icon: Phone, 
    label: "Phone", 
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`
  },
  { 
    icon: MapPin, 
    label: "Location", 
    value: personalInfo.location,
    href: null
  }
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 bg-dots" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#6366f1]/15 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#ec4899]/10 rounded-full blur-[100px]" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#6366f1] font-medium mb-4 block">CONTACT</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-8"
          >
            <h3 className="text-2xl font-semibold text-white mb-6">Contact Information</h3>
            
            <div className="space-y-4 mb-8">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href || undefined}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={item.href ? { x: 5 } : {}}
                  className={`flex items-center gap-4 p-4 glass rounded-xl transition-colors ${
                    item.href ? "hover:bg-white/5 cursor-pointer" : ""
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6366f1]/20 to-[#ec4899]/10 flex items-center justify-center">
                    <item.icon className="text-[#6366f1]" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-[#6b7280]">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r ${social.color} text-white font-medium`}
                >
                  <social.icon size={18} />
                  <span className="sm:hidden lg:inline">{social.name}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-3xl p-8 flex flex-col justify-center items-center text-center"
          >
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#6366f1] to-[#ec4899] flex items-center justify-center mb-6 glow-soft">
              <Send className="text-white w-12 h-12" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">
              Let&apos;s Work Together
            </h3>
            <p className="text-[#9ca3af] mb-6">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <motion.a
              href={`mailto:${personalInfo.email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-full font-medium"
            >
              Send Message
              <ArrowUpRight size={18} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
