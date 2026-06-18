import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState("INITIALIZING TIMELINE ENGINE...");

  useEffect(() => {
    const statuses = [
      "INITIALIZING ARCHIVAL CHRONOLOGY...",
      "CALCULATING HISTORICAL DATA MATRICES...",
      "LOADING TESTIMONIES & ARTIFACT INDEX...",
      "GENERATING NUREMBERG JUDICIAL DATABASE...",
      "SYNCHRONIZING RECONSTRUCTED COGNITIVE LAYER...",
      "COMPLETE."
    ];

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        
        // Dynamic speed variations
        const increment = Math.floor(Math.random() * 8) + 4;
        const next = Math.min(prev + increment, 100);
        
        // Set context status based on percentage range
        const statusIdx = Math.min(Math.floor((next / 100) * statuses.length), statuses.length - 1);
        setStatus(statuses[statusIdx]);
        
        return next;
      });
    }, 85);

    return () => clearInterval(interval);
  }, []);

  // When 100% is hit, wait a small bit and call onComplete
  useEffect(() => {
    if (percent === 100) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 700);
      return () => clearTimeout(timeout);
    }
  }, [percent, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-[#0c0c0d] z-[999] flex flex-col justify-between p-10 font-mono text-zinc-400 select-none overflow-hidden"
      exit={{
        clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
        transition: { duration: 1.2, ease: [0.85, 0, 0.15, 1] }
      }}
    >
      {/* Decorative Grid Lines */}
      <div className="absolute inset-x-0 top-1/4 h-[0.5px] bg-zinc-800/40 pointer-events-none" />
      <div className="absolute inset-x-0 top-3/4 h-[0.5px] bg-zinc-800/40 pointer-events-none" />
      <div className="absolute inset-y-0 left-1/4 w-[0.5px] bg-zinc-800/40 pointer-events-none" />
      <div className="absolute inset-y-0 left-3/4 w-[0.5px] bg-zinc-800/40 pointer-events-none" />

      {/* Header Info */}
      <div className="flex justify-between items-start text-xs text-zinc-500 z-10">
        <div>
          <p className="tracking-widest font-bold text-zinc-300">SYSTEM ARCHITECTURE // LANDONORRIS.C_G</p>
          <p className="text-zinc-600 mt-1">THE HOLOCAUST HISTORICAL DOCUMENTARY</p>
        </div>
        <div className="text-right">
          <p>EST. DEP: 1933 — 1945</p>
          <p className="text-zinc-600 mt-1">PREVIEW CODE: #482AB4BC</p>
        </div>
      </div>

      {/* Main Large Visual Counter */}
      <div className="relative flex flex-col justify-center items-center z-10 flex-grow">
        <motion.h1 
          className="text-[12vw] sm:text-[14vw] font-black leading-none font-extreme tracking-tighter text-[#E63946] flex items-baseline drop-shadow-[0_0_50px_rgba(230,57,70,0.25)]"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {String(percent).padStart(3, "0")}
          <span className="text-[3vw] text-zinc-600 ml-1 font-mono">%</span>
        </motion.h1>
        
        {/* Progress bar line */}
        <div className="w-full max-w-xl h-[1px] bg-zinc-800 relative mt-6 overflow-hidden">
          <motion.div 
            className="absolute left-0 top-0 h-full bg-[#E63946]"
            initial={{ width: "0%" }}
            animate={{ width: `${percent}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] sm:text-xs text-zinc-500 gap-4 sm:gap-0 z-10">
        <div className="flex items-center space-x-3">
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
          </span>
          <span className="tracking-wider uppercase">{status}</span>
        </div>
        
        <div className="flex space-x-8 text-[11px] text-zinc-600">
          <span className="hover:text-zinc-400 cursor-help transition-all">SOLEMN RECKONING DECK</span>
          <span>© 2026 GENERAL COURT CO</span>
        </div>
      </div>
    </motion.div>
  );
}
