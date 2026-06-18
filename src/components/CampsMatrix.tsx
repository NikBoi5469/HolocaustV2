import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CAMPS_DATA } from "../data";
import { CampData } from "../types";
import { ShieldAlert, MapPin, Eye, Radio, Navigation, HeartHandshake } from "lucide-react";

export default function CampsMatrix() {
  const [activeCampId, setActiveCampId] = useState<string>("auschwitz");

  const selectedCamp = CAMPS_DATA.find((c) => c.id === activeCampId) || CAMPS_DATA[0];

  // Helper to extract numerical deaths for the visual bar chart
  const getDeathValue = (deathsStr: string) => {
    if (deathsStr.includes("1,100,000")) return 1100000;
    if (deathsStr.includes("750,000")) return 825000;
    if (deathsStr.includes("600,000")) return 600000;
    if (deathsStr.includes("250,000")) return 250000;
    if (deathsStr.includes("152,000")) return 152000;
    if (deathsStr.includes("78,000")) return 156500;
    return 100000;
  };

  const maxDeath = 1100000;

  const getCoordinatesForCamp = (latLongStr: string) => {
    // e.g. "50.0274° N, 19.2056° E"
    const cleanStr = latLongStr.replace(/[°NE\s]/g, "");
    const parts = cleanStr.split(",");
    const lat = parseFloat(parts[0]) || 50;
    const long = parseFloat(parts[1]) || 19;
    
    // map Polish boundaries: lat [49, 54], long [14, 24]
    const x = ((long - 14.0) / 10.0) * 100;
    const y = 100 - (((lat - 49.0) / 5.0) * 100);
    return { x: Math.max(10, Math.min(90, x)), y: Math.max(10, Math.min(90, y)) };
  };

  const coords = getCoordinatesForCamp(selectedCamp.latLong);

  return (
    <div className="relative py-12 px-4 sm:px-10 max-w-7xl mx-auto">
      {/* Editorial Introduction Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-zinc-800 pb-10 mb-12 gap-6">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-[#E63946] tracking-widest font-bold uppercase mb-2">
            TOPIC MODULE 03 // EX-1941-1945
          </p>
          <h2 className="text-4xl sm:text-5xl font-black font-extreme tracking-tight text-white leading-none">
            INDUSTRIALIZED <span className="text-stroke-white text-zinc-600">MURDER</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Following the Wannsee Conference in January 1942, state-sanctioned policy transitioned into 
            an assembly-line mechanism of mass execution. Six specialized camps in occupied Poland 
            became dedicated execution centers equipped with industrial custom gassing chambers.
          </p>
        </div>
        <div className="text-right font-mono text-xs text-zinc-500">
          <p>LOGISTICS REGISTRY DATA EXPLOITED</p>
          <p className="text-[#FFB703]">SELECT CAMP ROW TO UPDATE REGIONAL COORDINATES</p>
        </div>
      </div>

      {/* Grid Layout Split Screen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Database List Rows */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="p-3 border-b border-zinc-800/80 hidden md:grid grid-cols-12 gap-4 font-mono text-[9px] text-zinc-500 tracking-wider">
            <span className="col-span-5 uppercase">FACILITY IDENTIFIER</span>
            <span className="col-span-3 uppercase">OPERATIONAL INTERVAL</span>
            <span className="col-span-4 uppercase text-right">ESTIMATED LIFE LOSS COUNT</span>
          </div>

          <div className="space-y-2">
            {CAMPS_DATA.map((camp) => {
              const isActive = activeCampId === camp.id;
              const ratio = getDeathValue(camp.estimatedDeaths) / maxDeath;

              return (
                <div
                  key={camp.id}
                  onClick={() => setActiveCampId(camp.id)}
                  onMouseEnter={() => setActiveCampId(camp.id)}
                  className={`group p-4 border transition-all duration-300 cursor-pointer select-none relative ${
                    isActive 
                      ? "bg-[#18181b] border-[#E63946] glow-accent" 
                      : "bg-[#141416] border-zinc-800/80 hover:border-zinc-700 hover:bg-[#161619]"
                  }`}
                  data-cursor="EXPERT FILE"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center">
                    {/* Facility Identifier */}
                    <div className="col-span-12 md:col-span-5 flex items-center space-x-3">
                      <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-[#E63946]" : "bg-zinc-600"} shrink-0`}></span>
                      <div>
                        <span className="font-display font-black text-white text-sm uppercase tracking-tight block group-hover:text-[#E63946] transition-colors">
                          {camp.name}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500 block mt-0.5">
                          {camp.location.split(",")[0]}
                        </span>
                      </div>
                    </div>

                    {/* Operational Interval */}
                    <div className="col-span-6 md:col-span-3">
                      <span className="font-mono text-xs text-zinc-400">
                        {camp.years}
                      </span>
                    </div>

                    {/* Death Estimate Count */}
                    <div className="col-span-6 md:col-span-4 text-left md:text-right flex flex-col md:items-end">
                      <span className="font-mono text-sm font-black text-[#FFB703]">
                        {camp.estimatedDeaths}
                      </span>
                      <span className="font-mono text-[9px] text-zinc-500 block uppercase tracking-tighter">
                        HUMAN SOULS RECORDED
                      </span>
                    </div>
                  </div>

                  {/* Relative Indicator bar beneath row */}
                  <div className="w-full h-[1.5px] bg-zinc-900 absolute bottom-0 left-0 overflow-hidden">
                    <motion.div
                      className={`h-full ${isActive ? "bg-[#E63946]" : "bg-zinc-800 group-hover:bg-zinc-700"}`}
                      initial={{ width: "0%" }}
                      animate={{ width: `${ratio * 100}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-zinc-900/30 border border-zinc-800/60 rounded-sm font-mono text-[10px] text-zinc-500 leading-relaxed max-w-xl">
            <span className="text-[#E63946] font-bold mr-1 block sm:inline">[!] HISTORICAL REGISTER RECORD:</span> 
            All death figures are conservative estimates compiled by the US Holocaust Memorial Museum 
            derived from survivors, deportation transport indices, and SS administrative remains.
          </div>
        </div>

        {/* Right Column: Detailed Coordinate / Mapping Card */}
        <div className="lg:col-span-5 bg-[#151517] border border-zinc-800 p-6 sm:p-8 relative overflow-hidden">
          {/* Subtle diagnostic grids */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

          <div className="relative z-10 space-y-6">
            {/* Header info */}
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono text-[9px] text-[#E63946] tracking-widest block uppercase font-bold">
                  GEOGRAPHIC RADAR DETECT
                </span>
                <span className="font-mono text-zinc-500 text-xs mt-1 block">
                  LOC: {selectedCamp.latLong}
                </span>
              </div>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="text-[#E63946]"
              >
                <Radio className="w-5 h-5" />
              </motion.div>
            </div>

             {/* Geographic Radar target locator with SVG tracking grid */}
            <div className="h-[210px] bg-[#111112] border border-zinc-800 rounded-sm relative overflow-hidden flex items-center justify-center">
              {/* Animated coordinates grid */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e63946_1px,transparent_1px)] bg-[size:16px_16px]" />
              
              {/* Outer boundary scan circle */}
              <div className="absolute w-[160px] h-[160px] rounded-full border border-zinc-850/60 flex items-center justify-center">
                <div className="absolute w-[110px] h-[110px] rounded-full border border-zinc-800/80 border-dashed" />
                <div className="absolute w-[60px] h-[60px] rounded-full border border-[#E63946]/10" />
              </div>

              {/* Dynamic targeting system lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Horizontal reference tracing line */}
                <motion.line
                  x1="0"
                  y1={`${coords.y}%`}
                  x2="100%"
                  y2={`${coords.y}%`}
                  stroke="rgba(230, 57, 70, 0.25)"
                  strokeWidth="0.5"
                  strokeDasharray="4 4"
                  animate={{ y: 0 }}
                  transition={{ type: "spring", damping: 20 }}
                />
                {/* Vertical reference tracing line */}
                <motion.line
                  x1={`${coords.x}%`}
                  y1="0"
                  x2={`${coords.x}%`}
                  y2="100%"
                  stroke="rgba(230, 57, 70, 0.25)"
                  strokeWidth="0.5"
                  strokeDasharray="4 4"
                  animate={{ x: 0 }}
                  transition={{ type: "spring", damping: 20 }}
                />
                
                {/* Targeting reticle dot */}
                <motion.g
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ x: `${coords.x}%`, y: `${coords.y}%`, scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                >
                  <circle r="6" fill="rgba(230, 57, 70, 0.2)" stroke="#E63946" strokeWidth="1.5" />
                  <circle r="1" fill="#E63946" />
                  <line x1="-12" y1="0" x2="12" y2="0" stroke="#E63946" strokeWidth="0.7" />
                  <line x1="0" y1="-12" x2="0" y2="12" stroke="#E63946" strokeWidth="0.7" />
                  <circle r="12" fill="none" stroke="#E63946" strokeWidth="0.5" strokeDasharray="3 2" className="animate-spin" style={{ transformOrigin: "0px 0px" }} />
                </motion.g>
              </svg>

              {/* Continuous sweep beam line overlay */}
              <div className="absolute w-1/2 h-0.5 bg-gradient-to-r from-[#E63946]/40 to-transparent origin-left left-1/2 top-1/2 animate-[spin_5s_linear_infinite]" />

              {/* Holographic readout HUD labels */}
              <div className="absolute bottom-2 left-3 font-mono text-[8px] text-zinc-500 uppercase tracking-widest">
                SYS: POLAND-DECT // RDR_V.32
              </div>
              <div className="absolute top-2 right-3 font-mono text-[8px] text-[#FFB703] uppercase tracking-widest font-bold">
                LOCK CONFIRMED
              </div>

              <div className="absolute bottom-3 right-3 text-right">
                <span className="font-mono text-[9px] text-[#E63946] block uppercase tracking-tighter font-extrabold">
                  {selectedCamp.name.split("-")[0]}
                </span>
                <span className="font-mono text-[7.5px] text-zinc-600 block leading-none uppercase">
                  AZIMUTH TARGET LOCK
                </span>
              </div>
            </div>

            {/* Details and data tags */}
            <div className="space-y-4">
              <div className="border-b border-zinc-800/80 pb-3">
                <span className="font-mono text-[9px] text-[#FFB703] tracking-widest block uppercase font-black">
                  CAMP TYPOLOGY DESCRIPTOR
                </span>
                <p className="text-white font-display font-medium text-sm mt-1 uppercase">
                  {selectedCamp.type}
                </p>
              </div>

              <div>
                <span className="font-mono text-[9px] text-zinc-500 tracking-widest block uppercase font-bold">
                  LOGISTICS DETAILED CONTEXT
                </span>
                <motion.p
                  key={selectedCamp.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-zinc-400 text-xs sm:text-sm leading-relaxed mt-1"
                >
                  {selectedCamp.details}
                </motion.p>
              </div>
            </div>

            {/* Micro details metrics */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800/60 text-[10.5px]">
              <div>
                <span className="font-mono text-zinc-500 block uppercase">OPERATIONAL LIMITS</span>
                <span className="font-mono text-zinc-300 font-bold uppercase">{selectedCamp.years}</span>
              </div>
              <div>
                <span className="font-mono text-zinc-500 block uppercase">PRIMARY LOCATION</span>
                <span className="font-mono text-zinc-300 font-bold uppercase">{selectedCamp.location.split(",")[1]?.trim()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
