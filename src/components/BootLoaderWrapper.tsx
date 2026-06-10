"use client";

import { useState, useEffect } from "react";
import BootLoader from "./BootLoader";
import { motion, AnimatePresence } from "framer-motion";

export default function BootLoaderWrapper({ children }: { children: React.ReactNode }) {
  const [bootComplete, setBootComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hasBooted = sessionStorage.getItem("nexops_booted");
    if (hasBooted === "true") {
      setBootComplete(true);
    }
    setLoading(false);
  }, []);

  const handleBootComplete = () => {
    sessionStorage.setItem("nexops_booted", "true");
    setBootComplete(true);
  };

  if (loading) {
    return <div className="fixed inset-0 bg-brand-black" />; // Blank screen while reading sessionStorage
  }

  return (
    <>
      <AnimatePresence>
        {!bootComplete && <BootLoader onComplete={handleBootComplete} />}
      </AnimatePresence>
      
      {bootComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="contents"
        >
          {children}
        </motion.div>
      )}
    </>
  );
}
