"use client";

import { motion } from "framer-motion";
import NetworkGraph from "@/components/NetworkGraph";
import { Terminal, Shield } from "lucide-react";

// Custom SVG Brand Icons
const GithubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatarIcon: React.ReactNode;
  skills: { name: string; level: number }[];
  social: { twitter?: string; github?: string; linkedin?: string };
}

const team: TeamMember[] = [
  {
    name: "Alex Thorne",
    role: "DevOps Architect & Lead",
    bio: "Specialist in large-scale Kubernetes engineering, automated container flows, and infrastructure declarative compliance systems.",
    avatarIcon: <Terminal className="w-8 h-8 text-brand-cyan" />,
    skills: [
      { name: "Kubernetes", level: 95 },
      { name: "Terraform", level: 90 },
      { name: "Go / Python", level: 85 },
    ],
    social: { github: "#", linkedin: "#" },
  },
  {
    name: "Elena Rostova",
    role: "SecOps Lead Specialist",
    bio: "Pioneering secure supply chain pipelines, automated compliance scanning modules, and network security policies.",
    avatarIcon: <Shield className="w-8 h-8 text-brand-cyan" />,
    skills: [
      { name: "CI/CD Security", level: 92 },
      { name: "Cloud IAM / IAM policies", level: 88 },
      { name: "Penetration Testing", level: 82 },
    ],
    social: { github: "#", linkedin: "#", twitter: "#" },
  },
];

export default function MembersPage() {
  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase mb-4 block">
          &gt; network.peers()
        </span>
        <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6">
          Core <span className="text-gradient">Engineers</span>
        </h1>
        <p className="text-gray-400 font-inter max-w-2xl mx-auto text-sm md:text-base">
          Our core operators managing development pipelines, operational security overlays, and container synchronization tools.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {team.map((member, idx) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-brand-cyan/20"
          >
            <div>
              {/* Profile Card Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center">
                  {member.avatarIcon}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-space font-bold text-white group-hover:text-brand-cyan transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-mono text-brand-cyan uppercase tracking-wider">{member.role}</p>
                </div>
              </div>

              {/* Bio */}
              <p className="text-gray-400 font-inter text-sm leading-relaxed mb-6">
                {member.bio}
              </p>

              {/* Skills progress */}
              <div className="space-y-4 mb-8">
                <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Skill Indexes</h4>
                {member.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-gray-400">{skill.name}</span>
                      <span className="text-brand-cyan">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social profiles */}
            <div className="flex items-center gap-4 pt-6 border-t border-white/5">
              {member.social.github && (
                <a href={member.social.github} className="text-gray-500 hover:text-white transition-colors hover-trigger">
                  <GithubIcon />
                </a>
              )}
              {member.social.linkedin && (
                <a href={member.social.linkedin} className="text-gray-500 hover:text-white transition-colors hover-trigger">
                  <LinkedinIcon />
                </a>
              )}
              {member.social.twitter && (
                <a href={member.social.twitter} className="text-gray-500 hover:text-white transition-colors hover-trigger">
                  <TwitterIcon />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Network Interactive Graph */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full"
      >
        <NetworkGraph />
      </motion.div>
    </div>
  );
}
