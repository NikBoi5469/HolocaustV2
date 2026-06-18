import { useState, useRef, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ARTIFACTS } from "../data";
import { Artifact } from "../types";
import { ArrowLeft, ArrowRight, BookOpen, Quote, HelpCircle, Sparkles, X } from "lucide-react";

export default function ArtifactCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedArtifact, setSelectedArtifact] = useState<Artifact | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  
  // 3D perspective mouse hover tilt state
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeArtifact = ARTIFACTS[activeIdx];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Find x and y offsets relative to center of the card
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Convert to maximum rotation degrees (e.g., 15)
    const rotX = -(y / rect.height) * 20;
    const rotY = (x / rect.width) * 20;
    
    setTilt({ x: rotX, y: rotY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const nextArtifact = () => {
    setActiveIdx((prev) => (prev + 1) % ARTIFACTS.length);
  };

  const prevArtifact = () => {
    setActiveIdx((prev) => (prev - 1 + ARTIFACTS.length) % ARTIFACTS.length);
  };

  return (
    <div className="relative py-12 px-4 sm:px-10 max-w-7xl mx-auto">
      {/* Editorial Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-zinc-800 pb-10 mb-12 gap-6">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-[#E63946] tracking-widest font-bold uppercase mb-2">
            TOPIC MODULE 04 // RE-1933-1945
          </p>
          <h2 className="text-4xl sm:text-5xl font-black font-extreme tracking-tight text-white leading-none">
            REBELLION & <span className="text-stroke-white text-zinc-600">DEFIANCE</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Amidst total systemic isolation and violence, targeted populations and individual rescuers 
            engineered spiritual resilience, armed uprisings, and miraculous rescue channels to defy the 
            totalitarian machine of extermination.
          </p>
        </div>
        <div className="text-right font-mono text-xs text-zinc-500">
          <p>IMMERSIVE ARTIFACT CAROUSEL ACTIVE</p>
          <p className="text-[#FFB703]">MOVE MOUSE TO INTERACT UPON CARDS</p>
        </div>
      </div>

      {/* Extreme interactive core 3D card layout */}
      <div className="flex flex-col items-center justify-center min-h-[550px] relative">
        {/* Subtle background marquee stream */}
        <div className="absolute top-1/2 left-0 w-full overflow-hidden opacity-5 pointer-events-none -translate-y-1/2">
          <h3 className="text-[12vw] font-black tracking-widest whitespace-nowrap uppercase text-white leading-none select-none">
            DEFENCE • RESISTANCE • HEROIS • DEFIANCE • PASSAGE
          </h3>
        </div>

        {/* 3D Tilted Interactive Frame */}
        <div className="relative w-full max-w-md z-10 p-4">
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transformStyle: "preserve-3d"
            }}
            className="w-full bg-[#161619] border border-zinc-800 rounded-sm p-6 sm:p-10 shadow-[0_30px_100px_rgba(0,0,0,0.8)] cursor-pointer select-none relative transition-all duration-150 group"
            onClick={() => setSelectedArtifact(activeArtifact)}
            data-cursor="INSPECT"
          >
            {/* Gloss reflection overlay and grid accent */}
            <div className="absolute inset-x-0 top-0 h-[0.5px] bg-[#E63946]/30 pointer-events-none" />
            <div className="absolute top-0 left-0 w-[4px] h-0 bg-[#E63946] group-hover:h-full transition-all duration-300" />

            <div className="flex justify-between items-start mb-10 font-mono text-[9px] text-zinc-500">
              <span className="uppercase">CHAMBER INDEX FILE: 0{activeIdx + 1}</span>
              <span className="text-[#FFB703] uppercase font-bold">{activeArtifact.year}</span>
            </div>

            {/* Immersive centered symbol / index representation */}
            <div className="h-[200px] flex items-center justify-center relative mb-8">
              <motion.div 
                className="text-8xl select-none"
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotateY: [tilt.y * 0.4, tilt.y * 0.5, tilt.y * 0.4]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                {activeArtifact.visualShorthand}
              </motion.div>
              
              <div className="absolute bottom-0 text-center flex flex-col justify-center">
                <span className="font-mono text-[9.5px] text-zinc-500 tracking-widest block uppercase">ARTIFACT RECONSTRUCTED TYPE</span>
                <span className="font-mono text-zinc-300 text-xs mt-1 block uppercase font-bold group-hover:text-[#E63946] transition-colors">
                  {activeArtifact.title}
                </span>
              </div>
            </div>

            {/* Bottom details card */}
            <div className="border-t border-zinc-800/80 pt-5 text-center">
              <span className="font-mono text-[9px] text-[#E63946] uppercase tracking-widest block font-bold mb-1">
                {activeArtifact.subtitle}
              </span>
              <p className="text-zinc-400 text-xs sm:text-sm line-clamp-2">
                {activeArtifact.description}
              </p>
              <div className="mt-4 inline-flex items-center space-x-2 text-[10px] font-mono text-[#FFB703] group-hover:text-white transition-colors uppercase font-bold">
                <BookOpen className="w-4.5 h-4.5 text-[#FFB703] group-hover:text-[#E63946] transition-colors" />
                <span>TAP TO READ DIARY ACCUSED DETAILS</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Carousel manual navigation triggers and state dots */}
        <div className="flex items-center space-x-8 mt-10 z-10 font-mono text-xs">
          <button
            onClick={prevArtifact}
            className="p-3 border border-zinc-800 bg-[#141416] hover:bg-[#E63946] hover:border-transparent text-white transition-all duration-300 rounded-sm"
            data-cursor="PREVIOUS"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
          </button>

          <span className="text-zinc-500 tracking-widest">
            {activeIdx + 1} <span className="text-[#E63946]">/</span> {ARTIFACTS.length}
          </span>

          <button
            onClick={nextArtifact}
            className="p-3 border border-zinc-800 bg-[#141416] hover:bg-[#E63946] hover:border-transparent text-white transition-all duration-300 rounded-sm"
            data-cursor="NEXT ARTIFACT"
          >
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Slider dots indicator */}
        <div className="flex space-x-2 mt-4 z-10">
          {ARTIFACTS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`h-1.5 rounded-full transition-all ${
                activeIdx === idx ? "w-6 bg-[#E63946]" : "w-1.5 bg-zinc-800 hover:bg-zinc-700"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Morphing Full Screen Immersive Detail Modal */}
      <AnimatePresence>
        {selectedArtifact && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 select-none md:select-text">
            {/* Dark blur backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/98 cursor-zoom-out"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArtifact(null)}
            />

            <motion.div
              className="relative bg-[#151518] border border-zinc-800 max-w-2xl w-full p-8 overflow-y-auto max-h-[85vh] text-[#F5F5F7] glow-accent z-10"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* Close Button */}
              <button
                className="absolute top-5 right-5 text-zinc-500 hover:text-white transition-colors p-2"
                onClick={() => setSelectedArtifact(null)}
                data-cursor="CLOSE"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <span className="font-mono text-[9px] tracking-widest text-[#E63946] border border-[#E63946]/30 px-2 py-0.5 rounded-sm bg-[#E63946]/5 uppercase">
                  HISTORICAL COMPILATION EVIDENCE
                </span>
                <span className="font-mono text-xs font-bold text-zinc-400">
                  {selectedArtifact.year}
                </span>
              </div>

              {/* Symbol large representation */}
              <div className="flex items-center space-x-4 border-b border-zinc-800 pb-5 mb-6">
                <span className="text-4xl">{selectedArtifact.visualShorthand}</span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black font-extreme text-white leading-tight">
                    {selectedArtifact.title}
                  </h3>
                  <span className="text-xs font-mono text-[#FFB703] block uppercase mt-0.5">
                    REGIONAL FOCUS: {selectedArtifact.subtitle}
                  </span>
                </div>
              </div>

              {/* Main archival testimony quotes */}
              {selectedArtifact.fullQuote && (
                <div className="relative bg-[#111112] p-8 border-l-2 border-[#E63946] mb-6">
                  <div className="absolute top-2 right-2 text-zinc-800">
                    <Quote className="w-10 h-10 transform rotate-180 opacity-30" />
                  </div>
                  
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-base sm:text-lg font-display text-white font-medium italic leading-relaxed relative z-10"
                  >
                    "{selectedArtifact.fullQuote}"
                  </motion.p>
                  
                  <p className="font-mono text-xs text-[#FFB703] mt-4 font-bold text-right uppercase">
                    — {selectedArtifact.quotedBy}
                  </p>
                </div>
              )}

              {/* Overview body */}
              <div className="space-y-4">
                <h4 className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase font-black">
                  ARCHIVAL FILE BACKGROUND ANALYSIS:
                </h4>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans">
                  {selectedArtifact.description} This asset provides clear material proof of direct active and spiritual resistance to total exclusion. During these events, common citizens risked their properties, livelihoods, and immediate survival to support refugees, document ongoing war crimes, and preserve raw human records of their final moments of freedom.
                </p>
              </div>

              {/* Footer */}
              <div className="mt-8 border-t border-zinc-800/80 pt-5 flex justify-between items-center text-[10px] font-mono text-zinc-600">
                <span>WAR SECURE PRESERVATION PROJECT EST-1943</span>
                <span>AUTHENTICITY VERIFIED // D-04</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
