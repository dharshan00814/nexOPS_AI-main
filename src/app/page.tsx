"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Users, Rocket, Cpu, Globe, Shield, Code } from "lucide-react";
import TerminalTyping from "@/components/TerminalTyping";
import ThreeCanvas from "@/components/ThreeCanvas";

const features = [
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Web Development",
    description: "High-performance web applications built with cutting-edge frameworks and modern architecture.",
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "DevOps & Cloud",
    description: "Automated CI/CD pipelines, containerized deployments, and scalable cloud infrastructure.",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Cyber Security",
    description: "Enterprise-grade security solutions, penetration testing, and vulnerability assessments.",
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Application Development",
    description: "Native and cross-platform applications engineered for performance and user experience.",
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: "Automation & AI",
    description: "Intelligent automation workflows powered by machine learning and predictive analytics.",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Team Augmentation",
    description: "Expert engineers integrated into your team to accelerate delivery and knowledge transfer.",
  },
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "24/7", label: "Support Coverage" },
  { value: "10+", label: "Team Members" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <div>
      {/* ─── HERO SECTION ─── */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <ThreeCanvas />

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-8"
          >
            <span className="inline-block px-4 py-2 text-xs font-mono text-brand-cyan border border-brand-cyan/30 rounded-full bg-brand-cyan/5 tracking-widest uppercase">
              System Status: Online
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <TerminalTyping />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/projects"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-brand-blue text-white font-inter font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,102,255,0.5)] hover-trigger"
            >
              <span className="relative z-10">Explore Projects</span>
              <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>

            <Link
              href="/members"
              className="group inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-inter font-semibold rounded-lg transition-all duration-300 hover:border-brand-cyan/50 hover:bg-brand-cyan/5 hover-trigger"
            >
              Join Our Team
              <Users className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-xs text-gray-500 font-mono tracking-wider">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-brand-cyan to-transparent" />
        </motion.div>
      </motion.section>

      {/* ─── STATS BAR ─── */}
      <section className="relative py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-3xl md:text-5xl font-orbitron font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 font-inter">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── FEATURES GRID ─── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase mb-4 block">
              &gt; capabilities.list()
            </span>
            <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-4">
              What We <span className="text-gradient">Build</span>
            </h2>
            <p className="text-gray-400 font-inter max-w-2xl mx-auto">
              We combine innovation with engineering excellence to deliver solutions that scale.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group glass-card rounded-xl p-8 transition-all duration-300 hover:border-brand-cyan/30 hover-trigger cursor-pointer"
              >
                <div className="w-14 h-14 rounded-lg bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-cyan mb-6 transition-all duration-300 group-hover:bg-brand-cyan/10 group-hover:border-brand-cyan/40 group-hover:neon-box">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-space font-bold text-white mb-3 group-hover:text-brand-cyan transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 font-inter text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden neon-border"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/20 via-transparent to-brand-cyan/20" />
            <div className="relative z-10 p-10 md:p-16 text-center">
              <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-white mb-4">
                Ready to <span className="text-gradient">Launch</span> Your Project?
              </h2>
              <p className="text-gray-400 font-inter max-w-xl mx-auto mb-8">
                Let&apos;s build something extraordinary together. From concept to deployment, we&apos;ve got you covered.
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-brand-cyan text-brand-black font-inter font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] hover-trigger"
              >
                Get In Touch
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-orbitron text-sm text-gray-500 tracking-wider">
              &copy; {new Date().getFullYear()} NEXOPS_IQ. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="text-sm text-gray-500 hover:text-brand-cyan transition-colors font-inter hover-trigger"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const navLinks = [
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Members", path: "/members" },
  { name: "Contact", path: "/contact" },
];
