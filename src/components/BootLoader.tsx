"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Smartphone, Cloud, RefreshCw } from "lucide-react";

interface Stage {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  animation: React.ReactNode;
}

export default function BootLoader({ onComplete }: { onComplete: () => void }) {
  const [activeStage, setActiveStage] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const stages: Stage[] = [
    {
      id: "web",
      name: "Websites Architecture",
      icon: <Globe className="w-6 h-6" />,
      color: "#00f0ff",
      animation: (
        <div className="relative w-36 h-24 border border-brand-cyan/30 rounded bg-brand-black/50 overflow-hidden flex flex-col p-1.5 gap-1">
          <div className="flex items-center gap-1 border-b border-brand-cyan/20 pb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
          </div>
          <div className="flex-grow flex flex-col gap-1">
            <motion.div initial={{ width: 0 }} animate={{ width: "80%" }} transition={{ duration: 0.8 }} className="h-1 bg-brand-cyan/40 rounded" />
            <motion.div initial={{ width: 0 }} animate={{ width: "50%" }} transition={{ duration: 0.8, delay: 0.2 }} className="h-1 bg-brand-blue/40 rounded" />
            <motion.div initial={{ width: 0 }} animate={{ width: "90%" }} transition={{ duration: 0.8, delay: 0.4 }} className="h-1 bg-brand-cyan/40 rounded" />
          </div>
        </div>
      )
    },
    {
      id: "app",
      name: "Mobile Applications",
      icon: <Smartphone className="w-6 h-6" />,
      color: "#0066ff",
      animation: (
        <div className="relative w-20 h-32 border-2 border-brand-blue/30 rounded-xl bg-brand-black/50 flex flex-col items-center justify-between p-2">
          <div className="w-6 h-1 bg-brand-blue/20 rounded-full" />
          <div className="w-full h-16 border border-brand-blue/10 rounded flex flex-col justify-center items-center gap-1.5 overflow-hidden">
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-6 h-6 rounded-full bg-brand-blue/20 border border-brand-blue/30 flex items-center justify-center">
              <Smartphone className="w-3.5 h-3.5 text-brand-blue" />
            </motion.div>
            <div className="w-8 h-1 bg-brand-blue/30 rounded" />
          </div>
          <div className="w-4 h-4 rounded-full border border-brand-blue/20" />
        </div>
      )
    },
    {
      id: "cloud",
      name: "Cloud Infrastructure",
      icon: <Cloud className="w-6 h-6" />,
      color: "#00f0ff",
      animation: (
        <div className="relative w-36 h-28 flex items-center justify-center">
          <Cloud className="w-16 h-16 text-brand-cyan/30 animate-pulse" />
          <div className="absolute inset-0 flex flex-col justify-center items-center gap-2 pt-2">
            <motion.div animate={{ y: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 2 }} className="px-2.5 py-0.5 border border-brand-cyan/40 rounded bg-brand-black/80 font-mono text-[10px] text-brand-cyan">
              S3://DATAPACKET
            </motion.div>
          </div>
        </div>
      )
    },
    {
      id: "devops",
      name: "DevOps & Automation",
      icon: <RefreshCw className="w-6 h-6" />,
      color: "#0066ff",
      animation: (
        <div className="relative w-36 h-28 flex items-center justify-center">
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} className="relative w-16 h-16 border border-dashed border-brand-blue rounded-full flex items-center justify-center">
            <RefreshCw className="w-8 h-8 text-brand-blue" />
          </motion.div>
          <div className="absolute font-mono text-[9px] text-brand-blue mt-20">
            AUTO_DEPLOY_RUNNING
          </div>
        </div>
      )
    }
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    const cycleStages = () => {
      if (activeStage < stages.length - 1) {
        timer = setTimeout(() => {
          setActiveStage((prev) => prev + 1);
        }, 1200); // Spend 1.2s on each sector
      } else {
        // Complete loading
        timer = setTimeout(() => {
          setIsComplete(true);
          setTimeout(onComplete, 400); // Complete wrapper fadeout
        }, 1200);
      }
    };

    cycleStages();
    return () => clearTimeout(timer);
  }, [activeStage, onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-[200] bg-brand-black flex flex-col justify-center items-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="glass rounded-2xl p-8 max-w-md w-full mx-4 border border-white/5 shadow-[0_0_50px_rgba(0,102,255,0.05)] flex flex-col items-center gap-8">
            {/* Header Stage Tracker */}
            <div className="flex gap-3 w-full justify-between items-center px-2">
              {stages.map((s, idx) => (
                <div key={s.id} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      idx < activeStage
                        ? "bg-brand-cyan/20 border border-brand-cyan text-brand-cyan shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                        : idx === activeStage
                        ? "bg-brand-blue/20 border border-brand-blue text-brand-blue animate-pulse"
                        : "bg-white/2 border border-white/5 text-gray-600"
                    }`}
                  >
                    {s.icon}
                  </div>
                  <span className={`text-[9px] font-mono uppercase ${idx === activeStage ? "text-white" : "text-gray-600"}`}>
                    {s.id}
                  </span>
                </div>
              ))}
            </div>

            {/* Animation Viewer Panel */}
            <div className="w-full h-44 border border-white/5 bg-brand-black/30 rounded-xl flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center justify-center gap-4"
                >
                  {stages[activeStage].animation}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Stage Info & Progress */}
            <div className="w-full space-y-4 text-center">
              <div className="h-6 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={activeStage}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="font-orbitron font-bold text-white tracking-widest text-sm uppercase"
                  >
                    {stages[activeStage].name}
                  </motion.h3>
                </AnimatePresence>
              </div>

              {/* Loader progress bar */}
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan"
                  initial={{ width: "0%" }}
                  animate={{ width: `${((activeStage + 1) / stages.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
