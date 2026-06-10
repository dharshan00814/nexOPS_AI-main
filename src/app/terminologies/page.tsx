"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Terminal, ArrowRight, ShieldCheck, Cpu } from "lucide-react";

interface GlossaryItem {
  term: string;
  category: "DevOps" | "Cloud" | "Docker" | "Kubernetes" | "CI/CD" | "Linux" | "AWS" | "Azure" | "Networking" | "Cyber Security";
  definition: string;
  details: string;
}

const glossary: GlossaryItem[] = [
  {
    term: "Infrastructure as Code (IaC)",
    category: "DevOps",
    definition: "Managing and provisioning infrastructure through machine-readable definition files, rather than physical hardware configuration or interactive configuration tools.",
    details: "Key tools include Terraform, OpenTofu, Ansible, and AWS CloudFormation. IaC allows operations teams to automate environment provisioning, track infrastructure version history in Git, and enforce configuration consistency across testing, staging, and production environments."
  },
  {
    term: "Kubernetes Orchestration",
    category: "Kubernetes",
    definition: "An open-source container orchestration system for automating software deployment, scaling, and management.",
    details: "Originally designed by Google, Kubernetes groups containers that make up an application into logical units for easy management and discovery. It manages container lifecycle, schedules workloads across worker nodes, and performs self-healing rollouts when pods crash."
  },
  {
    term: "Docker Virtualization",
    category: "Docker",
    definition: "A set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
    details: "Containers are isolated from one another and bundle their own software, libraries and configuration files; they can communicate through well-defined channels. All containers are run by a single operating system kernel and are thus more lightweight than virtual machines."
  },
  {
    term: "Zero Trust Security",
    category: "Cyber Security",
    definition: "An IT security model that requires strict identity verification for every person and device trying to access resources on a private network.",
    details: "Under zero trust, no user or device is trusted by default from either inside or outside the network perimeter. Continuous verification is required through multi-factor authentication, device posture checks, IAM validation, and end-to-end encryption of all transactional traffic."
  },
  {
    term: "CI/CD Pipelines",
    category: "CI/CD",
    definition: "A method to frequently deliver apps to customers by introducing automation into the stages of app development.",
    details: "CI/CD stands for Continuous Integration and Continuous Delivery or Deployment. It automates testing, compiling, containerizing, and releasing code changes, decreasing integration delays and ensuring new features are safely deployed without manual intervention."
  },
  {
    term: "AWS Cloud Infrastructure",
    category: "AWS",
    definition: "Amazon Web Services is a comprehensive, evolving cloud computing platform provided by Amazon.",
    details: "It offers a mix of infrastructure as a service (IaaS), platform as a service (PaaS) and packaged software as a service (SaaS) offerings. Key elements include EC2 (compute instances), S3 (object storage), and RDS (relational databases)."
  }
];

export default function TerminologiesPage() {
  const [search, setSearch] = useState("");
  const [selectedTerm, setSelectedTerm] = useState<GlossaryItem | null>(glossary[0]);
  const [typedDefinition, setTypedDefinition] = useState("");

  // Play a typewriter typing animation for selected definition when it changes
  useEffect(() => {
    if (!selectedTerm) return;
    setTypedDefinition("");
    let index = 0;
    const fullText = selectedTerm.definition;
    let timer: NodeJS.Timeout;

    const type = () => {
      if (index < fullText.length) {
        setTypedDefinition((prev) => prev + fullText.charAt(index));
        index++;
        timer = setTimeout(type, 15);
      }
    };
    type();

    return () => clearTimeout(timer);
  }, [selectedTerm]);

  const filteredGlossary = glossary.filter(
    (item) =>
      item.term.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Head */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase mb-4 block">
          &gt; terminal.glossary()
        </span>
        <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6">
          Tech <span className="text-gradient">Glossary</span>
        </h1>
        <p className="text-gray-400 font-inter max-w-2xl mx-auto text-sm md:text-base">
          Interactive console utility to search and examine cloud architecture and devops glossary.
        </p>
      </motion.div>

      {/* Terminal Board */}
      <div className="glass rounded-xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(0,240,255,0.05)]">
        {/* Terminal Header */}
        <div className="bg-brand-navy border-b border-white/5 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 rounded-full bg-rose-500/80" />
            <div className="w-3.5 h-3.5 rounded-full bg-amber-500/80" />
            <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs font-mono text-gray-500">guest@nexops-iq:~</span>
          <div className="w-12" />
        </div>

        {/* Console grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 min-h-[500px]">
          {/* Left search & list panel */}
          <div className="lg:col-span-1 border-r border-white/5 p-6 flex flex-col gap-6">
            {/* Search Box */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search terminologies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-sm font-mono text-white placeholder-gray-500 focus:outline-none focus:border-brand-cyan/50 focus:bg-white/10 transition-all"
              />
              <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
            </div>

            {/* List */}
            <div className="flex-grow overflow-y-auto max-h-[400px] space-y-2 pr-2">
              {filteredGlossary.map((item) => (
                <button
                  key={item.term}
                  onClick={() => setSelectedTerm(item)}
                  className={`w-full text-left p-3.5 rounded-lg border transition-all duration-200 hover-trigger flex flex-col gap-1.5 ${
                    selectedTerm?.term === item.term
                      ? "bg-brand-cyan/5 border-brand-cyan/30 text-brand-cyan"
                      : "bg-transparent border-transparent text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="text-sm font-space font-bold tracking-wide">{item.term}</span>
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[10px] font-mono uppercase tracking-widest opacity-60">
                      {item.category}
                    </span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}

              {filteredGlossary.length === 0 && (
                <div className="text-center py-12 text-gray-500 font-mono text-sm">
                  No match found.
                </div>
              )}
            </div>
          </div>

          {/* Right detail console panel */}
          <div className="lg:col-span-2 p-8 bg-brand-black/50 font-mono text-sm flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {selectedTerm ? (
                <motion.div
                  key={selectedTerm.term}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  {/* Category tag */}
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-brand-cyan animate-pulse" />
                    <span className="text-xs uppercase text-brand-cyan font-bold tracking-widest">
                      {selectedTerm.category}
                    </span>
                  </div>

                  {/* Term title */}
                  <h2 className="text-2xl md:text-3xl font-orbitron font-bold text-white tracking-wide">
                    {selectedTerm.term}
                  </h2>

                  {/* Dynamic typewriter definition */}
                  <div className="bg-white/2 rounded-lg p-5 border border-white/5 leading-relaxed text-gray-300">
                    <span className="text-brand-blue font-bold mr-2">&gt;</span>
                    {typedDefinition}
                    <span className="inline-block w-2.5 h-4 bg-brand-cyan ml-1 animate-pulse align-middle" />
                  </div>

                  {/* In-depth details card */}
                  {typedDefinition === selectedTerm.definition && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest">
                        <Cpu className="w-3.5 h-3.5" />
                        <span>Architectural Details</span>
                      </div>
                      <p className="text-gray-400 leading-relaxed">
                        {selectedTerm.details}
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <Terminal className="w-12 h-12 mb-4 opacity-30" />
                  <span>Select a glossary node to inspect definition details.</span>
                </div>
              )}
            </AnimatePresence>

            {/* Bottom details footer status */}
            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-500">
              <span>Nodes: {glossary.length} active</span>
              <span>Memory check: OK</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
