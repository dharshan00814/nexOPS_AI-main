"use client";

import { motion } from "framer-motion";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

const events: TimelineEvent[] = [
  {
    year: "2024",
    title: "The Genesis",
    description: "NexOps IQ founded by a team of elite automation architects and cloud systems experts.",
  },
  {
    year: "2025",
    title: "Decentralized Scaling",
    description: "Expanded core intelligence engine to orchestrate large-scale multicloud deployments natively.",
  },
  {
    year: "2026",
    title: "AI Integrations",
    description: "Launched self-healing infrastructure agents powered by customized LLM routing protocols.",
  },
];

export default function Timeline() {
  return (
    <div className="relative max-w-4xl mx-auto px-4 py-12">
      {/* Center line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-cyan via-brand-blue to-transparent hidden md:block" />

      <div className="space-y-12 md:space-y-24">
        {events.map((event, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div key={event.year} className="relative flex flex-col md:flex-row items-center">
              {/* Connector line for mobile */}
              <div className="absolute left-1/2 transform -translate-x-1/2 top-8 w-px bg-brand-cyan/20 h-full md:hidden" />

              {/* Event card */}
              <div className={`w-full md:w-1/2 ${isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:order-last"}`}>
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, type: "spring" }}
                  className="glass-card p-6 rounded-xl relative hover:border-brand-cyan/30 hover:shadow-[0_0_20px_rgba(0,240,255,0.05)]"
                >
                  <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase mb-1 block">
                    {event.year}
                  </span>
                  <h3 className="text-xl font-orbitron font-bold text-white mb-2">{event.title}</h3>
                  <p className="text-gray-400 font-inter text-sm leading-relaxed">{event.description}</p>
                </motion.div>
              </div>

              {/* Node point */}
              <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center z-10 my-4 md:my-0">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="w-4 h-4 bg-brand-black border-2 border-brand-cyan rounded-full shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                />
              </div>

              {/* Spacer for structure */}
              <div className="hidden md:block w-1/2" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
