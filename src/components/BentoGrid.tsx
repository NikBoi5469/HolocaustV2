import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BENTO_ITEMS } from "../data";
import { BentoItem } from "../types";
import { FileText, Calendar, Compass, ShieldAlert, Award, X, Scale } from "lucide-react";

export default function BentoGrid() {
  const [selectedItem, setSelectedItem] = useState<BentoItem | null>(null);

  return (
    <div className="relative py-12 px-4 sm:px-10 max-w-7xl mx-auto">
      {/* Editorial Introduction Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-zinc-800 pb-10 mb-12 gap-6">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-[#E63946] tracking-widest font-bold uppercase mb-2">
            TOPIC MODULE 01 // CR-1933-1938
          </p>
          <h2 className="text-4xl sm:text-5xl font-black font-extreme tracking-tight text-white leading-none">
            DEMOCRACY <span className="text-stroke-white text-zinc-600">DISMANTLED</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            The years 1933 to 1938 witnessed the deliberate, legalistic degradation of German democracy. 
            Through a series of synchronized legislative acts, the National Socialist regime manufactured 
            crisis, suspended fundamental human liberties, and codified biological segregation into formal state law.
          </p>
        </div>
        <div className="text-right font-mono text-xs text-zinc-500">
          <p>STAGES OF EXCLUSION LOG : 05 NODES</p>
          <p className="text-[#FFB703]">SELECT NODE TO EXPLOIT DETAILED EVIDENCE</p>
        </div>
      </div>

      {/* Bento Layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
        {BENTO_ITEMS.map((item) => {
          const isSelected = selectedItem?.id === item.id;
          return (
            <motion.div
              key={item.id}
              className={`${item.gridSpan} relative bg-[#151517] border border-zinc-800/80 hover:border-[#E63946]/50 p-6 flex flex-col justify-between overflow-hidden cursor-pointer group transition-all duration-300 select-none`}
              onClick={() => setSelectedItem(item)}
              whileHover={{ y: -4 }}
              data-cursor="EXPLAIN"
            >
              {/* Corner Accent Line */}
              <div className="absolute top-0 left-0 w-[4px] h-0 bg-[#E63946] group-hover:h-full transition-all duration-300" />
              
              {/* Archival typewriter document background overlay */}
              {item.id === "enabling-act" && (
                <div className="absolute inset-0 p-4 font-mono text-[8px] text-zinc-500/5 uppercase select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-40 opacity-15 overflow-hidden">
                  <div className="border border-white/5 h-full p-3 relative bg-zinc-950/40">
                    <div className="absolute bottom-4 right-4 w-16 h-16 rounded-full border border-red-950/30 flex flex-col items-center justify-center rotate-12">
                      <span className="text-[5px] text-red-900/30 block">DEUTSCHES REICH</span>
                      <span className="text-[8px] text-red-900/40 font-bold block">1933</span>
                    </div>
                    <p className="font-bold underline text-zinc-500/30 font-serif text-[10px] mb-1.5 text-center">Reichsgesetzblatt // JG. 1933</p>
                    <p className="leading-tight mb-1 font-serif text-zinc-400/20">§ 1. Reichsgesetze können außer in dem in der Reichsverfassung vorgesehenen Verfahren auch durch die Reichsregierung beschlossen werden.</p>
                    <p className="leading-tight font-serif text-zinc-400/20">§ 2. Die von der Reichsregierung beschlossenen Gesetze können von der Reichsverfassung abweichen.</p>
                  </div>
                </div>
              )}
              {item.id === "civil-exclusion" && (
                <div className="absolute inset-0 p-4 font-mono text-[8px] text-zinc-500/5 uppercase select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-40 opacity-15 overflow-hidden">
                  <div className="border border-white/5 h-full p-3 relative bg-zinc-950/40">
                    <div className="absolute top-4 right-4 w-12 h-12 rounded-full border border-red-950/30 flex items-center justify-center -rotate-12">
                      <span className="text-[5px] text-red-900/30 block">BOYKOTTBEHÖRDE</span>
                    </div>
                    <p className="font-bold underline text-zinc-500/30 font-serif text-[10px] mb-1.5 text-center">GESETZ ZUR WIEDERHERSTELLUNG DES BERUFSBEAMTENTUMS</p>
                    <p className="leading-tight font-serif text-zinc-400/20">§ 3 (Arierparagraph). Beamte, die nicht arischer Abstammung sind, sind in den Ruhestand zu versetzen.</p>
                  </div>
                </div>
              )}
              {item.id === "nuremberg-laws" && (
                <div className="absolute inset-0 p-4 font-mono text-[8px] text-zinc-500/5 uppercase select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-40 opacity-15 overflow-hidden">
                  <div className="border border-white/5 h-full p-3 relative bg-zinc-950/40">
                    <div className="absolute bottom-6 left-6 w-16 h-16 rounded-full border border-red-950/30 flex flex-col items-center justify-center -rotate-45">
                      <span className="text-[5px] text-red-900/30 block font-bold">REICHSTAGSAMT</span>
                    </div>
                    <p className="font-bold underline text-zinc-500/30 font-serif text-[10px] mb-1.5 text-center">GESETZ ZUM SCHUTZE DES DEUTSCHEN BLUTES UND DER DEUTSCHEN EHRE</p>
                    <p className="leading-tight mb-1.5 font-serif text-zinc-400/20">§ 1. Eheschließungen zwischen Juden und Staatsangehörigen deutschen oder artverwandten Blutes sind verboten.</p>
                    <p className="leading-tight font-serif text-zinc-400/20">§ 2. Außerehelicher Verkehr ist verboten.</p>
                  </div>
                </div>
              )}
              {item.id === "sterilization-laws" && (
                <div className="absolute inset-0 p-4 font-mono text-[8px] text-zinc-500/5 uppercase select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-40 opacity-15 overflow-hidden">
                  <div className="border border-white/5 h-full p-3 relative bg-zinc-950/40">
                    <p className="font-bold underline text-zinc-400/25 font-serif text-[9px] mb-1.5 text-center">GESETZ ZUR VERHÜTUNG ERBKRANKEN NACHWUCHSES</p>
                    <p className="leading-tight font-serif text-zinc-400/20">§ 1. Wer erbkrank ist, kann durch chirurgischen Eingriff unfruchtbar gemacht werden, wenn nach den Erfahrungen der ärztlichen Wissenschaft.</p>
                  </div>
                </div>
              )}
              {item.id === "kristallnacht" && (
                <div className="absolute inset-0 p-4 font-mono text-[8px] text-zinc-500/5 uppercase select-none pointer-events-none transition-opacity duration-300 group-hover:opacity-40 opacity-15 overflow-hidden">
                  <div className="border border-white/5 h-full p-3 relative bg-zinc-950/40">
                    <div className="absolute top-4 right-10 w-20 h-8 border border-red-950/30 flex items-center justify-center rotate-6">
                      <span className="text-[6px] text-red-950/30 font-black block">GEHEIMESTAATSPOLIZEI</span>
                    </div>
                    <p className="font-bold underline text-zinc-400/25 font-serif text-[9px] mb-1.5 text-center">TELEGRAPHSCHREIBEN // GENERAL BRIEFING</p>
                    <p className="leading-tight font-serif text-zinc-400/20">Betrifft: Demonstration gegen die Juden in der heutigen Nacht. Die Polizei hat die Zerstörungen von Synagogen nicht zu hindern, es sei denn, dass Gefahr für deutsches Eigentum besteht.</p>
                  </div>
                </div>
              )}

              {/* Year indicator top right & Tag */}
              <div className="flex justify-between items-start">
                <span className="font-mono text-[10px] tracking-widest text-[#FFB703] border border-[#FFB703]/30 px-2 py-0.5 rounded-sm bg-[#FFB703]/5 uppercase">
                  {item.tag}
                </span>
                <span className="font-mono text-xs font-bold text-zinc-500 group-hover:text-white transition-colors">
                  {item.year}
                </span>
              </div>

              {/* Central Graphic Placeholders based on content */}
              <div className="my-2 flex-grow flex items-center justify-start opacity-70 group-hover:opacity-100 transition-opacity">
                {item.visualType === "document" && (
                  <div className="flex items-center space-x-3">
                    <FileText className="w-8 h-8 text-zinc-500 group-hover:text-[#E63946] transition-colors" />
                    <div>
                      <span className="font-mono text-[9px] text-zinc-600 block">DRAFT CODE: GER_REG_33</span>
                      <span className="font-mono text-xs text-zinc-300 font-bold block uppercase group-hover:text-white">CONSTITUTIVE LAW</span>
                    </div>
                  </div>
                )}
                {item.visualType === "quote" && (
                  <div className="flex items-center space-x-3">
                    <Scale className="w-8 h-8 text-zinc-500 group-hover:text-[#E63946] transition-colors" />
                    <div>
                      <span className="font-mono text-[9px] text-zinc-600 block">JURIDICAL EXCLUSION</span>
                      <span className="font-mono text-xs text-zinc-300 font-bold block uppercase">CIVIL RIGHTS DISMISSED</span>
                    </div>
                  </div>
                )}
                {item.visualType === "chart" && (
                  <div className="w-full">
                    <div className="flex justify-between items-end mb-1 text-[10px] font-mono text-zinc-500">
                      <span>STERILIZATION RATIO</span>
                      <span className="text-zinc-300">350,000 CASES</span>
                    </div>
                    <div className="w-full h-[3px] bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-[#E63946]/80 group-hover:bg-[#E63946]" style={{ width: "85%" }} />
                    </div>
                  </div>
                )}
                {item.visualType === "map" && (
                  <div className="flex items-center space-x-3">
                    <ShieldAlert className="w-8 h-8 text-zinc-500 group-hover:text-[#E63946] transition-colors" />
                    <div>
                      <span className="font-mono text-[9px] text-zinc-600 block">ORGANIZED POGROM CRITERION</span>
                      <span className="font-mono text-xs text-zinc-300 font-bold block uppercase group-hover:text-white">POGROM DESTRUCTION GRID</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Title & Static description */}
              <div className="mt-auto">
                <p className="font-mono text-[10px] text-zinc-500 mb-1">NODE {item.id.toUpperCase()}</p>
                <h3 className="text-lg font-bold text-white group-hover:text-[#E63946] font-display leading-snug transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1 line-clamp-1 group-hover:text-zinc-200 transition-colors">
                  {item.summary}
                </p>
              </div>

              {/* Visual Decorative Dots at bottom right */}
              <span className="absolute bottom-2 right-2 text-[9px] font-mono text-zinc-700 tracking-tighter">
                {item.metric ? `${item.metric} // ${item.metricLabel?.slice(0, 10)}` : "CODE.05"}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Detail Overlay Morphing Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 select-none md:select-text">
            {/* Dark Backdrop */}
            <motion.div
              className="absolute inset-0 bg-[#070708]/95 cursor-zoom-out"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
            />

            {/* Modal Body */}
            <motion.div
              className="relative bg-[#161618] border border-zinc-800 max-w-2xl w-full p-8 overflow-y-auto max-h-[85vh] text-[#F5F5F7] glow-accent z-10 font-sans"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
            >
              {/* Close Button top-right */}
              <button
                className="absolute top-5 right-5 text-zinc-500 hover:text-white transition-colors p-2"
                onClick={() => setSelectedItem(null)}
                data-cursor="CLOSE"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Tag & Year */}
              <div className="flex items-center space-x-3 mb-4">
                <span className="font-mono text-[10px] tracking-widest text-[#FFB703] border border-[#FFB703]/30 px-2.5 py-1 rounded-sm bg-[#FFB703]/5 uppercase font-medium">
                  {selectedItem.tag}
                </span>
                <span className="font-mono text-xs font-bold text-zinc-400">
                  {selectedItem.year}
                </span>
              </div>

              {/* Big Title */}
              <h3 className="text-2xl sm:text-3xl font-black font-extreme text-white border-b border-zinc-800 pb-5 mb-5 leading-tight">
                {selectedItem.title}
              </h3>

              {/* Context Metric Callout */}
              {selectedItem.metric && (
                <div className="bg-[#111112] border-l-2 border-[#E63946] p-4 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                  <div>
                    <span className="font-mono text-[9px] text-[#E63946] tracking-widest block uppercase font-bold">STATE METRIC EVIDENCE_KEY</span>
                    <span className="text-zinc-400 text-xs mt-1 block">{selectedItem.metricLabel}</span>
                  </div>
                  <span className="font-mono text-3xl font-black text-white pr-2 mt-2 md:mt-0">
                    {selectedItem.metric}
                  </span>
                </div>
              )}

              {/* Short explanation summary */}
              <p className="text-zinc-300 leading-relaxed text-sm mb-6 font-medium italic">
                "{selectedItem.summary}"
              </p>

              {/* Full Bulleted Archival Explanations */}
              <div className="space-y-4">
                <h4 className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase font-black">
                  CHRONOLOGICAL DETAILED METADATA:
                </h4>
                <ul className="space-y-3.5">
                  {selectedItem.details.map((detail, idx) => (
                    <motion.li
                      key={idx}
                      className="flex items-start text-xs sm:text-sm text-zinc-400 leading-relaxed"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <span className="font-mono text-[11px] text-[#E63946] mr-3 mt-1 font-bold">
                        [{String(idx + 1).padStart(2, "0")}]
                      </span>
                      <span>{detail}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Legal Warning/Solemnity Footer inside Modal */}
              <div className="mt-8 border-t border-zinc-800/80 pt-5 flex justify-between items-center text-[10px] font-mono text-zinc-600 select-none">
                <span>GERMAN RECREATIONAL LAW REGISTER 1933-1938</span>
                <span>NOT FOR TAMPERING // CL-9</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
