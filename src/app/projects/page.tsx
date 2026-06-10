"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitFork, Star, Tag, Terminal } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: "cloud" | "devops" | "ai" | "web";
  description: string;
  stars: number;
  forks: number;
  language: string;
  languageColor: string;
  status: "stable" | "beta" | "production";
}

const projects: Project[] = [
  {
    id: "ops-nexus",
    title: "NexOps Core Orchestrator",
    category: "devops",
    description: "Decentralized control plane managing multiple cloud workloads with dynamic traffic shifting and automated certificate deployments.",
    stars: 342,
    forks: 48,
    language: "Go",
    languageColor: "#00ADD8",
    status: "production",
  },
  {
    id: "self-heal",
    title: "Self-Healing Infrastructure Agent",
    category: "ai",
    description: "Autonomous agent parsing live tracing logs to trigger automated rollback scripts and scaling pools based on telemetry anomalies.",
    stars: 589,
    forks: 91,
    language: "Python",
    languageColor: "#3572A5",
    status: "beta",
  },
  {
    id: "pulse-dash",
    title: "NexOps Pulse Dashboard",
    category: "web",
    description: "Next-gen real-time monitoring dashboard featuring customized WebGL graph feeds, secure tunnel settings, and incident triage utilities.",
    stars: 215,
    forks: 19,
    language: "TypeScript",
    languageColor: "#3178C6",
    status: "stable",
  },
  {
    id: "edge-sync",
    title: "Decentralized Edge Storage Sync",
    category: "cloud",
    description: "Global consensus storage layer synchronizing config variables and metadata properties across high-availability cloud targets.",
    stars: 184,
    forks: 22,
    language: "Rust",
    languageColor: "#DEA584",
    status: "production",
  },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<"all" | "cloud" | "devops" | "ai" | "web">("all");

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 md:mb-16"
      >
        <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase mb-4 block">
          &gt; repository.list()
        </span>
        <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6">
          System <span className="text-gradient">Projects</span>
        </h1>
        <p className="text-gray-400 font-inter max-w-2xl mx-auto text-sm md:text-base">
          A showcase of our core open-source repositories and cloud deployment suites.
        </p>
      </motion.div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {(["all", "devops", "ai", "web", "cloud"] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-lg font-mono text-xs tracking-wider uppercase border transition-all duration-300 hover-trigger ${
              filter === cat
                ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                : "border-white/10 text-gray-400 hover:text-white hover:border-white/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-brand-cyan/20"
            >
              {/* Header */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-brand-cyan" />
                    <span className="text-xs font-mono text-gray-500">{project.id}.git</span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider ${
                      project.status === "production"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : project.status === "beta"
                        ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                        : "bg-brand-blue/10 text-brand-blue border border-brand-blue/20"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-space font-bold text-white mb-3 group-hover:text-brand-cyan transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 font-inter text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Footer / Stats */}
              <div className="flex items-center justify-between pt-6 border-t border-white/5 font-mono text-xs text-gray-500">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: project.languageColor }}
                    />
                    <span>{project.language}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-gray-400" />
                    <span>{project.stars}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5 text-gray-400" />
                    <span>{project.forks}</span>
                  </div>
                </div>
                
                <a
                  href="#"
                  className="flex items-center gap-1 hover:text-brand-cyan transition-colors hover-trigger"
                >
                  <span>Deploy</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
