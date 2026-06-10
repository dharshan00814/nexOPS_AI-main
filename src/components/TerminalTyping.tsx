"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function TerminalTyping() {
  const lines = [
    "NexOps IQ...",
    "Building Future Technology...",
    "Website building • Applications • DevOps • Cloud • Automation • Innovation"
  ];

  const [displayedText, setDisplayedText] = useState(["", "", ""]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  useEffect(() => {
    if (currentLineIndex >= lines.length) return;

    let timeoutId: NodeJS.Timeout;
    const targetLine = lines[currentLineIndex];
    const currentLength = displayedText[currentLineIndex].length;

    if (currentLength < targetLine.length) {
      timeoutId = setTimeout(() => {
        setDisplayedText((prev) => {
          const newLines = [...prev];
          newLines[currentLineIndex] = targetLine.substring(0, currentLength + 1);
          return newLines;
        });
      }, Math.random() * 50 + 30); // Random typing speed
    } else {
      // Move to next line after a short pause
      timeoutId = setTimeout(() => {
        setCurrentLineIndex((prev) => prev + 1);
      }, 500);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, currentLineIndex]);

  return (
    <div className="font-mono text-left max-w-4xl mx-auto space-y-4">
      {lines.map((line, idx) => (
        <div 
          key={idx} 
          className={`text-xl md:text-3xl lg:text-4xl ${
            idx === 0 ? "font-orbitron font-bold text-white tracking-widest neon-text mb-4" :
            idx === 1 ? "text-gray-300 mb-6" :
            "text-brand-cyan text-sm md:text-lg opacity-80"
          }`}
        >
          {idx === 0 && <span className="text-brand-blue mr-4">&gt;</span>}
          {idx === 1 && <span className="text-brand-blue mr-4">$</span>}
          {idx === 2 && <span className="text-brand-blue mr-4">#</span>}
          
          {displayedText[idx]}
          
          {currentLineIndex === idx && (
            <motion.span
              className="inline-block w-3 md:w-4 h-[1em] bg-brand-cyan ml-2 align-middle"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
