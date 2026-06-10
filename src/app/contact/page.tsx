"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InteractiveMap from "@/components/InteractiveMap";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import confetti from "canvas-confetti";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate network submission delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);

    // Trigger success confetti explosion
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#00f0ff", "#0066ff", "#ffffff"],
    });
  };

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
          &gt; portal.connect()
        </span>
        <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-white mb-6">
          Establish <span className="text-gradient">Contact</span>
        </h1>
        <p className="text-gray-400 font-inter max-w-2xl mx-auto text-sm md:text-base">
          Submit transmission credentials below or connect with our primary global operations centers.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact details & Map */}
        <div className="space-y-8">
          <div className="glass-card rounded-2xl p-8 space-y-6">
            <h2 className="text-2xl font-orbitron font-bold text-white mb-6">Operations Center</h2>
            
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-brand-cyan mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-mono text-xs text-gray-500 uppercase tracking-widest">Secure Transmission</h3>
                <p className="text-white font-inter text-sm md:text-base mt-1">ops@nexops-iq.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-brand-cyan mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-mono text-xs text-gray-500 uppercase tracking-widest">Direct Link</h3>
                <p className="text-white font-inter text-sm md:text-base mt-1">+1 (800) 555-0199</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-brand-cyan mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-mono text-xs text-gray-500 uppercase tracking-widest">Co-ordinates</h3>
                <p className="text-white font-inter text-sm md:text-base mt-1">
                  100 Pine Street, Floor 21<br />
                  San Francisco, CA 94111
                </p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <InteractiveMap />
          </motion.div>
        </div>

        {/* Contact Form */}
        <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="peer w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-transparent focus:outline-none focus:border-brand-cyan/50 focus:bg-white/10 transition-all font-mono"
                    id="name"
                    placeholder="Name"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 -top-2.5 text-[10px] font-mono text-brand-cyan bg-brand-black px-1.5 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-3.5 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-brand-cyan peer-focus:bg-brand-black pointer-events-none"
                  >
                    Name
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="peer w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-transparent focus:outline-none focus:border-brand-cyan/50 focus:bg-white/10 transition-all font-mono"
                    id="email"
                    placeholder="Email Address"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 -top-2.5 text-[10px] font-mono text-brand-cyan bg-brand-black px-1.5 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-3.5 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-brand-cyan peer-focus:bg-brand-black pointer-events-none"
                  >
                    Email Address
                  </label>
                </div>

                <div className="relative">
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="peer w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-transparent focus:outline-none focus:border-brand-cyan/50 focus:bg-white/10 transition-all font-mono resize-none"
                    id="message"
                    placeholder="Transmission Message"
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-4 -top-2.5 text-[10px] font-mono text-brand-cyan bg-brand-black px-1.5 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-500 peer-placeholder-shown:top-3.5 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:text-[10px] peer-focus:text-brand-cyan peer-focus:bg-brand-black pointer-events-none"
                  >
                    Transmission Message
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group inline-flex items-center justify-center gap-2 px-6 py-4 bg-brand-cyan text-brand-black font-inter font-bold rounded-lg transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] disabled:opacity-50 hover-trigger"
                >
                  {isSubmitting ? (
                    <span className="font-mono text-xs animate-pulse">TRANSMITTING...</span>
                  ) : (
                    <>
                      <span>Transmit Credentials</span>
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-6"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-cyan/15 border border-brand-cyan/30 text-brand-cyan mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-orbitron font-bold text-white">Transmission Successful</h3>
                <p className="text-gray-400 font-inter max-w-sm mx-auto text-sm leading-relaxed">
                  Your communications packets have been routed into our queue. A system architect will respond shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="font-mono text-xs text-brand-cyan hover:underline hover-trigger"
                >
                  &gt; reset_transmission_form()
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
