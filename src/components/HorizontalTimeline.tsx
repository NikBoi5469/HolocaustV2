import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ArrowRight, 
  CornerDownRight, 
  Database, 
  MapPin, 
  FileText, 
  Compass, 
  ShieldAlert, 
  Cpu, 
  Activity, 
  Waypoints,
  FileCheck2
} from "lucide-react";

// Chronological Data Node Structure
interface TimelineNode {
  id: string;
  year: string;
  dateStr: string;
  tag: string;
  summary: string;
  coordinates: string;
  locationLabel: string;
  type: "document" | "ledger" | "glitch" | "map" | "admin";
  metric: string;
  metricLabel: string;
}

const TIMELINE_NODES: TimelineNode[] = [
  {
    id: "node_1",
    year: "1933",
    dateStr: "JAN 1933",
    tag: "DICTATORIAL MANDATE",
    summary: "Adolf Hitler is appointed Chancellor. Within months, the Reichstag Fire Decree suspends primary civil liberties, institutionalizing state censorship and establishing unchecked police authority.",
    coordinates: "LOC: 52.5200° N, 13.4050° E",
    locationLabel: "BERLIN REICH CHANCELLERY",
    type: "document",
    metric: "01",
    metricLabel: "AUTHORIZED ENABLING INITIATIVE"
  },
  {
    id: "node_2",
    year: "1935",
    dateStr: "SEPT 1935",
    tag: "BIOLOGICAL LEGISLATION",
    summary: "The Nuremberg Laws are decreed. Jewish people are stripped of Reich citizenship and banned from marrying individuals of German blood, defining identity strictly through state-enforced racial biology.",
    coordinates: "LOC: 49.4521° N, 11.0767° E",
    locationLabel: "NUREMBERG CONGREGATION FIELD",
    type: "ledger",
    metric: "02",
    metricLabel: "GENEALOGICAL PURITY SECTORS"
  },
  {
    id: "node_3",
    year: "1938",
    dateStr: "NOV 1938",
    tag: "STATE-SPONSORED TERROR",
    summary: "Kristallnacht (The Night of Broken Glass). Coordinated violent anti-Jewish pogroms erupt throughout Germany and Austria. Synagogues burn, businesses lay destroyed, and 30,000 men are sent to camps.",
    coordinates: "LOC: 48.1351° N, 11.5820° E",
    locationLabel: "SYNAGOGUE TEMPLE DISTRICTS",
    type: "glitch",
    metric: "03",
    metricLabel: "MUNICIPAL ASSAULT VECTORS"
  },
  {
    id: "node_4",
    year: "1941",
    dateStr: "OCT 1941",
    tag: "MASS LOGISTICAL DEPORTATION",
    summary: "General emigration is completely banned. Mass deportations of Jewish citizens from the Reich territory into occupied Eastern segregation districts and closed ghettos commence via military train line networks.",
    coordinates: "LOC: 52.2297° N, 21.0122° E",
    locationLabel: "WARSAW LOGISTICAL SECTOR",
    type: "map",
    metric: "04",
    metricLabel: "RAIL DEPORTEMENT PIPELINE"
  },
  {
    id: "node_5",
    year: "1942",
    dateStr: "JAN 1942",
    tag: "COORDINATED EXTERMINATION",
    summary: "The Wannsee Conference is held in Berlin. High-ranking Nazi and SS officials meet to coordinate, streamline, and codify the bureaucratic implementation of the industrialized 'Final Solution.'",
    coordinates: "LOC: 52.4170° N, 13.1610° E",
    locationLabel: "WANNSEE CONFERENCE VILLA",
    type: "admin",
    metric: "05",
    metricLabel: "DECIMATE ADMINISTRATIVE PROTOCOL"
  }
];

export default function HorizontalTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // Scrambling coordinates effect state
  const [scrambledCoords, setScrambledCoords] = useState("");
  
  // Dragging slider states
  const [scrollOffset, setScrollOffset] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startOffsetRef = useRef(0);

  const activeNode = TIMELINE_NODES[activeIndex];
  const currentNode = hoveredIndex !== null ? TIMELINE_NODES[hoveredIndex] : activeNode;

  // Rapidly scramble coordinates text whenever target node changes
  useEffect(() => {
    let frame = 0;
    const targetText = currentNode.coordinates;
    const chars = "[]#%&+$@!*-?X0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    
    const interval = setInterval(() => {
      frame++;
      if (frame > 12) {
        setScrambledCoords(targetText);
        clearInterval(interval);
      } else {
        // Scramble with noise
        const scrambled = targetText
          .split("")
          .map((char, index) => {
            if (char === " " || char === ":" || char === "°" || char === "," || char === ".") return char;
            if (index > frame + 2) return chars[Math.floor(Math.random() * chars.length)];
            return targetText[index];
          })
          .join("");
        setScrambledCoords(scrambled);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [currentNode.id]);

  // Navigate keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => Math.min(TIMELINE_NODES.length - 1, prev + 1));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Drag and Swipe Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    startOffsetRef.current = scrollOffset;
  };

  const handleMouseMove = (e: React.MouseMoveEvent) => {
    if (!isDraggingRef.current) return;
    const dX = e.clientX - startXRef.current;
    
    // Limits of virtual dragging track offsets
    let newOffset = startOffsetRef.current + dX;
    const maxBound = 0;
    const minBound = -350; // Max horizontal drag space limit
    
    if (newOffset > maxBound) newOffset = maxBound;
    if (newOffset < minBound) newOffset = minBound;

    setScrollOffset(newOffset);
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  // Convert offset to percentage for the dynamic SVG vector rule growth
  const dragProgress = Math.abs(scrollOffset) / 350; // ranges from 0 to 1
  const timelineProgressPercent = activeIndex / (TIMELINE_NODES.length - 1);

  return (
    <div className="relative py-8 px-4 sm:px-10 max-w-7xl mx-auto overflow-hidden text-[#F5F5F7]">
      
      {/* Dynamic Location Map Watermark (Fades in dynamically on node selection) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentNode.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.12, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 flex items-center justify-center opacity-[0.11]"
          >
            {currentNode.type === "document" && (
              <svg className="w-[80%] h-[80%] text-white" viewBox="0 0 800 600" fill="none">
                <rect x="150" y="50" width="500" height="500" rx="4" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5 5" />
                <line x1="150" y1="120" x2="650" y2="120" stroke="currentColor" strokeWidth="0.5" />
                <line x1="150" y1="190" x2="650" y2="190" stroke="currentColor" strokeWidth="0.5" />
                <text x="200" y="100" fill="currentColor" fontSize="22" fontFamily="monospace" fontWeight="bold">NOTVERORDNUNG REICHSTAG</text>
                <rect x="200" y="240" width="400" height="200" stroke="currentColor" strokeWidth="0.5" />
                <line x1="220" y1="280" x2="580" y2="280" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3"/>
                <line x1="220" y1="320" x2="580" y2="320" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3"/>
                <line x1="220" y1="360" x2="580" y2="360" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3"/>
                <circle cx="400" cy="460" r="28" stroke="currentColor" strokeWidth="0.5" />
                <text x="382" y="465" fill="currentColor" fontSize="11" fontFamily="monospace">SEAL</text>
              </svg>
            )}

            {currentNode.type === "ledger" && (
              <svg className="w-[80%] h-[80%] text-[#FFB703]" viewBox="0 0 800 600" fill="none">
                <circle cx="400" cy="300" r="220" stroke="currentColor" strokeWidth="0.5" />
                <circle cx="400" cy="300" r="140" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                <circle cx="400" cy="300" r="60" stroke="currentColor" strokeWidth="0.5" />
                <line x1="400" y1="50" x2="400" y2="550" stroke="currentColor" strokeWidth="0.5" />
                <line x1="150" y1="300" x2="650" y2="300" stroke="currentColor" strokeWidth="0.5" />
                <text x="220" y="220" fill="currentColor" fontSize="10" fontFamily="monospace">GERMAN FAMILY TREE ARYAN MATRIX</text>
                <text x="490" y="390" fill="currentColor" fontSize="10" fontFamily="monospace">BIOLOGICAL CODE SECTORS</text>
              </svg>
            )}

            {currentNode.type === "glitch" && (
              <svg className="w-[80%] h-[80%] text-[#E63946]" viewBox="0 0 800 600" fill="none">
                <rect x="80" y="80" width="640" height="440" stroke="currentColor" strokeWidth="0.5" />
                <path d="M 120,200 L 250,110 L 320,310 L 450,220 L 510,410 L 680,180" stroke="currentColor" strokeWidth="2" strokeDasharray="20 4 2 4" />
                <circle cx="320" cy="310" r="8" fill="currentColor" />
                <circle cx="510" cy="410" r="8" fill="currentColor" />
                <text x="140" y="150" fill="currentColor" fontSize="14" fontFamily="monospace" fontWeight="bold">WARNING: STATE MASS DESTRUCTION EVENT</text>
                <line x1="80" y1="400" x2="720" y2="400" stroke="currentColor" strokeWidth="0.5" />
                <line x1="80" y1="410" x2="720" y2="410" stroke="currentColor" strokeWidth="0.5" />
              </svg>
            )}

            {currentNode.type === "map" && (
              <svg className="w-[80%] h-[80%] text-white" viewBox="0 0 800 600" fill="none">
                <rect x="50" y="50" width="700" height="500" stroke="currentColor" strokeWidth="0.5" />
                <path d="M 100,500 C 150,400 300,250 450,250 C 600,250 680,100 700,50" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M 200,450 C 350,300 450,180 600,100" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <text x="80" y="480" fill="currentColor" fontSize="11" fontFamily="monospace">DEPORTATION HUB: BERLIN</text>
                <text x="440" y="270" fill="currentColor" fontSize="11" fontFamily="monospace" fontWeight="bold">SEGREGATION STATION NODE</text>
                <circle cx="450" cy="250" r="6" fill="currentColor" />
              </svg>
            )}

            {currentNode.type === "admin" && (
              <svg className="w-[80%] h-[80%] text-[#FFB703]" viewBox="0 0 800 600" fill="none">
                <rect x="250" y="80" width="300" height="420" stroke="currentColor" strokeWidth="0.5" />
                <line x1="280" y1="120" x2="520" y2="120" stroke="currentColor" strokeWidth="0.5" />
                <line x1="280" y1="160" x2="520" y2="160" stroke="currentColor" strokeWidth="0.5" />
                <line x1="280" y1="200" x2="520" y2="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                <text x="280" y="240" fill="currentColor" fontSize="9" fontFamily="monospace">SS-Obergruppenführer Reinhard Heydrich</text>
                <text x="280" y="260" fill="currentColor" fontSize="9" fontFamily="monospace">Wannsee Villa Protocol Document // 1942</text>
                <rect x="280" y="300" width="240" height="150" stroke="currentColor" strokeWidth="0.5" />
                <line x1="300" y1="330" x2="500" y2="330" stroke="currentColor" strokeWidth="0.5" />
                <line x1="300" y1="360" x2="500" y2="360" stroke="currentColor" strokeWidth="0.5" />
              </svg>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* TECH HEADER CONTROLS SECTION */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-zinc-800 pb-8 mb-8 gap-6 pointer-events-auto">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-[#E63946] tracking-[0.25em] font-bold uppercase mb-2">
            CHAPTER CORE MODULE // HIGH-DENSITY CHRONICLE
          </p>
          <h2 className="text-4xl sm:text-5xl font-black font-extreme tracking-tight text-white leading-none">
            CHROMATIC <span className="text-stroke-white text-zinc-600">ELASTIC</span> TIMELINE
          </h2>
          <p className="text-zinc-400 mt-3 text-xs sm:text-sm leading-relaxed max-w-lg">
            Drag the horizontal railway, swipe pages, or hover over historical anchors to split the space-time vector and reveal archived legal artifacts and secure geo-coordinates of the regime's rapid expansion.
          </p>
        </div>

        {/* METADATA DIAGNOSTIC BOX */}
        <div className="border border-zinc-800 bg-zinc-950/60 p-4 rounded-sm min-w-[280px] font-mono text-[10px]">
          <div className="flex justify-between items-center text-zinc-500 pb-2 border-b border-zinc-900 mb-2">
            <span>DIAGNOSTIC TELEMETRY</span>
            <span className="flex h-1.5 w-1.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
          </div>
          <div className="space-y-1 text-zinc-400">
            <div className="flex justify-between">
              <span className="text-zinc-600 uppercase">ACTIVE COORDS:</span>
              <span className="text-emerald-400 font-bold whitespace-nowrap">{scrambledCoords || "SCANNING..."}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600 uppercase">LOCATION REF:</span>
              <span className="text-[#FFB703] uppercase tracking-wider font-extrabold">{currentNode.locationLabel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600 uppercase">VELOCITY BIAS:</span>
              <span className="text-zinc-400">{isDraggingRef.current ? "DRAG DEPTH_1.4X" : "STATIC LERP_1.0X"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* DRAG-COMPATIBLE WORKSPACE STAGE */}
      <div 
        ref={sliderRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className="relative min-h-[440px] border border-zinc-800 bg-[#141416]/50 backdrop-blur-sm px-6 py-10 flex flex-col justify-center select-none cursor-grab active:cursor-grabbing overflow-hidden z-10"
        data-cursor="SWIPE TIMELINE"
      >
        {/* PARALLAX LAYER: BACKGROUND STRUCTURAL CODE LINES (Slides slowest at 0.5x) */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-15 flex flex-col justify-between p-6 font-mono text-[9px] text-zinc-500 transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${scrollOffset * 0.4}px)` }}
        >
          <div className="flex justify-between">
            <span>SYS_REGISTER :: CHRONO_V2_MATRIX</span>
            <span>VECTOR_BIAS = {Math.round(scrollOffset * 0.4)}px</span>
            <span>MEM_ADDR_0x9F43</span>
          </div>
          <div className="space-y-1 font-mono leading-none">
            <p>0x001: IF APPOINTMENT_HITLER_1933 == TRUE ENABLE_STATE_CENSORSHIP()</p>
            <p>0x002: EXECUTE NUREMBERG_SEGREGATION_COEFFICIENT // SECTOR RED</p>
            <p>0x003: EMIT POGROM_RIOTS_ALERT (KRISTALLNACHT_1938_VEC)</p>
            <p>0x004: FORWARD TRAIN_LOGISTICS TO OUTPOST_REGISTRY_MATRIX</p>
          </div>
          <div className="flex justify-between">
            <span>DAMPED INERTIA_0.25</span>
            <span>GRID_RESOLUTION_0.50</span>
            <span>STRETCH_RATIO_1.14</span>
          </div>
        </div>

        {/* PARALLAX LAYER: CORE CENTRAL AXIS RULE & PROGRESS ROAD (True scroll speed 1.0x) */}
        <div 
          className="relative h-20 w-full flex items-center transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${scrollOffset * 1.0}px)` }}
        >
          {/* Continuous rule background path */}
          <div className="absolute left-0 right-[-400px] h-[0.5px] bg-zinc-800/80" />
          
          {/* SVG growing progress tracker rule across center */}
          <svg className="absolute left-0 right-[-400px] h-2 w-full pointer-events-none z-10">
            <line 
              x1="0" 
              y1="4" 
              x2="1400" 
              y2="4" 
              stroke="#E63946" 
              strokeWidth="1.5"
              strokeDasharray="1400"
              strokeDashoffset={1400 - (dragProgress * 1400 + timelineProgressPercent * 200)}
              className="transition-all duration-300 ease-out"
            />
          </svg>

          {/* CHRONOLOGICAL ANCHORED YEAR NODES ON CENTRAL AXIS */}
          <div className="absolute inset-y-0 left-10 right-[-200px] flex items-center justify-between">
            {TIMELINE_NODES.map((node, index) => {
              const isActive = activeIndex === index;
              const isHovered = hoveredIndex === index;
              
              return (
                <div 
                  key={node.id} 
                  className="relative flex flex-col items-center shrink-0 w-44"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  
                  {/* CENTRAL TICK DOT */}
                  <button 
                    onClick={() => setActiveIndex(index)}
                    className="relative z-20 flex items-center justify-center w-8 h-8 rounded-sm bg-neutral-950 border border-zinc-800 hover:border-[#E63946] group transition-all"
                  >
                    <div 
                      className={`w-2.5 h-2.5 rounded-sm transition-all duration-300 ${
                        isActive 
                          ? "bg-[#E63946] scale-120 rotate-45" 
                          : isHovered 
                            ? "bg-[#FFB703] scale-110" 
                            : "bg-zinc-700"
                      }`} 
                    />
                    
                    {/* Pulsing indicator circle when active */}
                    {isActive && (
                      <span className="absolute animate-ping inline-flex h-full w-full rounded-full bg-[#E63946]/30" />
                    )}
                  </button>

                  {/* DOUBLE VERTICAL TEXT SPLITTING TIMELINE EFFECT ON HOVER */}
                  <div className="absolute top-[-70px] flex flex-col items-center h-20 overflow-visible">
                    <div className="relative cursor-pointer h-16 flex flex-col items-center justify-center">
                      
                      {/* OUTLINE VERSION Year text sliding UPWARDS on hover */}
                      <motion.h3
                        animate={{ 
                          y: isHovered ? -24 : 0,
                          scale: isHovered ? 1.08 : 1,
                        }}
                        transition={{ 
                          type: "spring", 
                          stiffness: 140, 
                          damping: 15, 
                          mass: 0.8,
                          restSpeed: 0.001 
                        }}
                        onClick={() => setActiveIndex(index)}
                        className={`font-mono text-3xl font-black select-none text-stroke-white text-transparent leading-none pointer-events-auto ${
                          isActive ? "text-stroke-[#E63946]" : ""
                        }`}
                      >
                        {node.year}
                      </motion.h3>

                      {/* SOLID FILLED VERSION Year text sliding DOWNWARDS on hover */}
                      <motion.h3
                        animate={{ 
                          y: isHovered ? 24 : 0,
                          scale: isHovered ? 1.08 : 1,
                        }}
                        transition={{ 
                          type: "spring", 
                          stiffness: 140, 
                          damping: 15, 
                          mass: 0.8,
                          restSpeed: 0.001
                        }}
                        onClick={() => setActiveIndex(index)}
                        className={`absolute font-mono text-3xl font-black select-none leading-none pointer-events-auto ${
                          isActive ? "text-[#E63946]" : "text-white"
                        }`}
                      >
                        {node.year}
                      </motion.h3>

                      {/* HOVER INTEGRATION CARD: Revealing itself in the gap slide spaces */}
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8, y: 0 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ ease: [0.25, 1, 0.5, 1], duration: 0.4 }}
                          className="absolute z-40 top-[50%] -translate-y-1/2 bg-[#1b1c1e] border border-[#FFB703]/80 p-2.5 rounded-sm shadow-xl w-44 font-mono text-[9px] pointer-events-none"
                        >
                          <span className="text-[#FFB703] block font-bold mb-1">// COVERT SEC: {node.metric}</span>
                          <span className="text-zinc-300 leading-tight block">{node.tag}</span>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Sub-label under year */}
                  <span className="absolute bottom-[-32px] font-mono text-[9px] text-zinc-500 font-bold uppercase tracking-widest whitespace-nowrap">
                    {node.dateStr}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* PARALLAX LAYER: FOREGROUND CARDS & DETAILED INFO LAYOUTS (Accelerated slide speed 1.4x) */}
        <div 
          className="relative mt-12 w-full max-w-4xl mx-auto flex flex-col justify-between transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${scrollOffset * 1.3}px)` }}
        >
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeNode.id}
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ ease: [0.25, 1, 0.5, 1], duration: 0.48 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-2"
            >
              
              {/* Primary Content Block */}
              <div className="md:col-span-8 flex flex-col justify-between border-l border-zinc-800/80 pl-6 space-y-6">
                <div>
                  <div className="flex items-center space-x-2.5 mt-1">
                    <span className="px-2 py-0.5 rounded-sm bg-[#E63946]/10 border border-[#E63946]/20 font-mono text-[9px] font-bold text-[#E63946] tracking-widest uppercase">
                      INDEX NODES_O{activeNode.metric}
                    </span>
                    <span className="font-mono text-[9px] text-zinc-500 font-bold uppercase tracking-wider">
                      {activeNode.tag}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase mt-4 mb-3 font-extreme leading-tight">
                    {activeNode.tag.replace("-", " ")}
                  </h3>

                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed text-justify font-sans">
                    {activeNode.summary}
                  </p>
                </div>

                <div className="flex items-start space-x-3 text-xs text-zinc-500 pt-4 border-t border-zinc-900">
                  <CornerDownRight className="w-4 h-4 text-[#FFB703] shrink-0 mt-0.5 animate-pulse" />
                  <p className="leading-relaxed">
                    <span className="font-mono text-[9px] text-[#FFB703] font-bold uppercase mr-1.5">GEOREFERENCE STATION:</span>
                    {activeNode.locationLabel} — {activeNode.coordinates}
                  </p>
                </div>
              </div>

              {/* High-Contrast Info Metric Badge */}
              <div className="md:col-span-4 flex flex-col justify-between bg-zinc-950/70 border border-zinc-900 p-6 rounded-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 font-mono text-[8px] text-zinc-700 select-none">
                  SEC_METRIC_RECORDS
                </div>
                
                <div>
                  <div className="inline-flex p-2.5 rounded-sm bg-[#FFB703]/10 border border-[#FFB703]/20 mb-4 text-[#FFB703]">
                    {activeNode.type === "document" && <FileText className="w-5 h-5" />}
                    {activeNode.type === "ledger" && <Database className="w-5 h-5" />}
                    {activeNode.type === "glitch" && <ShieldAlert className="w-5 h-5 animate-pulse" />}
                    {activeNode.type === "map" && <Compass className="w-5 h-5" />}
                    {activeNode.type === "admin" && <FileCheck2 className="w-5 h-5" />}
                  </div>
                  
                  <span className="font-mono text-[10px] uppercase text-zinc-500 block mb-1">
                    METRIC SEQUENCE
                  </span>
                  <span className="font-mono text-3xl font-black text-white leading-none block">
                    {activeNode.metric} <span className="text-[#E63946] text-xs font-mono font-bold align-super">// 05</span>
                  </span>
                </div>

                <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400 font-extrabold mt-6 border-t border-zinc-900 pt-4">
                  {activeNode.metricLabel}
                </p>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* SWIPE HELP OVERLAY FOR TRACK WHEEL */}
        <div className="absolute bottom-2 right-4 font-mono text-[8px] text-zinc-500 hidden sm:block tracking-widest pointer-events-none select-none">
          SECURE_DECK: DRAG TO EXPAND TRACK / PRESS KEYS ARROWS
        </div>
      </div>

      {/* QUICK PREVIEW DIRECT TRIGGER BUTTONS */}
      <div className="mt-6 flex flex-col sm:flex-row gap-4 items-stretch justify-between pointer-events-auto z-20">
        <div className="grid grid-cols-2 sm:flex sm:flex-row gap-3">
          {TIMELINE_NODES.map((node, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={node.id}
                onClick={() => {
                  setActiveIndex(index);
                  // Centering calculations along the draggable scroll offset track
                  setScrollOffset(-index * 70);
                }}
                className={`px-4 py-3 border transition-all text-left flex flex-col justify-between rounded-sm ${
                  isActive 
                    ? "bg-[#1c1c1e] border-[#E63946] text-white" 
                    : "bg-[#141416]/40 border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300"
                }`}
                data-cursor={`GO TO ${node.year}`}
              >
                <span className="font-mono text-[8px] block">0{index + 1} // CHAPTER</span>
                <span className="font-display font-black text-xs uppercase tracking-tight block mt-1">
                  {node.year} NODE
                </span>
              </button>
            );
          })}
        </div>

        {/* STEP BUTTON CONSOLE */}
        <div className="flex items-center space-x-2 bg-zinc-950/40 p-1 rounded-sm border border-zinc-900 select-none">
          <button
            onClick={() => {
              const newIdx = Math.max(0, activeIndex - 1);
              setActiveIndex(newIdx);
              setScrollOffset(-newIdx * 70);
            }}
            disabled={activeIndex === 0}
            className="p-2 border border-zinc-800 bg-[#141416] hover:bg-[#1f1f23] disabled:opacity-20 text-white transition-all disabled:cursor-not-allowed"
            data-cursor="PREV"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <span className="font-mono text-[9px] text-zinc-500 px-3 uppercase">
            VECTOR INDEX {activeIndex + 1} / {TIMELINE_NODES.length}
          </span>

          <button
            onClick={() => {
              const newIdx = Math.min(TIMELINE_NODES.length - 1, activeIndex + 1);
              setActiveIndex(newIdx);
              setScrollOffset(-newIdx * 70);
            }}
            disabled={activeIndex === TIMELINE_NODES.length - 1}
            className="p-2 border border-zinc-800 bg-[#141416] hover:bg-[#1f1f23] disabled:opacity-20 text-white transition-all disabled:cursor-not-allowed"
            data-cursor="NEXT"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
