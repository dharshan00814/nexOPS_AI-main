"use client";

import { motion } from "framer-motion";
import Timeline from "@/components/Timeline";
import Image from "next/image";
import { Award, Compass, Eye, ShieldCheck } from "lucide-react";

const values = [
  {
    icon: <Compass className="w-6 h-6 text-brand-cyan" />,
    title: "Precision Navigation",
    description: "Architecting paths through complex system requirements with structured operational models.",
  },
  {
    icon: <Eye className="w-6 h-6 text-brand-cyan" />,
    title: "Omnipresent Observability",
    description: "Deep analytics tracing every container runtime, memory allocation, and transaction pipeline.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-brand-cyan" />,
    title: "Fortified Defense",
    description: "Injecting continuous security standards and threat profiling directly into deployment workflows.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* ─── TITLE HEAD ─── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 md:mb-24"
      >
        <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase mb-4 block">
          &gt; profile.init()
        </span>
        <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6">
          The <span className="text-gradient">NexOps IQ</span> Nexus
        </h1>
        <p className="text-gray-400 font-inter max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
          We are a core team of systems engineers, automation developers, and cloud architects building high-fidelity solutions for modern technology infrastructures.
        </p>
      </motion.div>

      {/* ─── MISSION & VISION ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 md:mb-32">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/5 rounded-bl-full pointer-events-none" />
          <h2 className="text-2xl md:text-3xl font-orbitron font-bold text-white mb-4">Our Mission</h2>
          <p className="text-gray-400 font-inter leading-relaxed text-sm md:text-base">
            To accelerate software lifecycle velocity by decoupling complexity from development operations. We build pipelines, modules, and orchestration suites that run reliably, securely, and autonomously.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-bl-full pointer-events-none" />
          <h2 className="text-2xl md:text-3xl font-orbitron font-bold text-white mb-4">Our Vision</h2>
          <p className="text-gray-400 font-inter leading-relaxed text-sm md:text-base">
            To define the next standard of self-healing infrastructure. We foresee environments where telemetry, automated deployments, and continuous security audits combine into a singular operating structure.
          </p>
        </motion.div>
      </div>

      {/* ─── TIMELINE ─── */}
      <section className="mb-24 md:mb-32">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase mb-2 block">
            &gt; timeline.log()
          </span>
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-white">Our Evolution</h2>
        </div>
        <Timeline />
      </section>

      {/* ─── CORE VALUES ─── */}
      <section className="mb-24 md:mb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-white">Core Protocols</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-8 rounded-xl hover:border-brand-cyan/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-brand-cyan/5 border border-brand-cyan/20 flex items-center justify-center mb-6">
                {v.icon}
              </div>
              <h3 className="text-xl font-space font-bold text-white mb-3">{v.title}</h3>
              <p className="text-gray-400 font-inter text-sm leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── FOUNDERS STORY ─── */}
      <section className="glass-card rounded-2xl p-8 md:p-16 overflow-hidden relative">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-blue/5 rounded-tl-full blur-[100px] pointer-events-none" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase block">
              &gt; founders.manifesto()
            </span>
            <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-white">Behind NexOps IQ</h2>
            <p className="text-gray-400 font-inter text-sm md:text-base leading-relaxed">
              NexOps IQ was born out of operational frustration. In the legacy landscape, deployment models, observability metrics, and infrastructure stacks were treated as isolated nodes. 
            </p>
            <p className="text-gray-400 font-inter text-sm md:text-base leading-relaxed">
              Our vision was to unify these streams. We designed a central control architecture that handles continuous containerization, cloud resource management, and auto-scaling logic through a single, responsive operational loop.
            </p>
          </motion.div>

          <div className="relative h-64 md:h-[400px] rounded-xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(0,102,255,0.1)]">
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-10" />
            {/* Displaying static abstract canvas overlay in place of profile photos for premium futuristic atmosphere */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-blue/20 via-brand-navy to-brand-black flex items-center justify-center">
              <Award className="w-20 h-20 text-brand-cyan animate-pulse" />
            </div>
            <div className="absolute bottom-6 left-6 z-20">
              <div className="text-lg font-orbitron font-bold text-white">System Architects</div>
              <div className="text-xs font-mono text-brand-cyan uppercase tracking-wider">NexOps Core Command</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
