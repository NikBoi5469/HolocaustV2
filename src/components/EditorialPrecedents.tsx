import { useState } from "react";
import { motion } from "motion/react";
import { NUREMBERG_TRIALS_FACTS } from "../data";
import { Scale, HeartHandshake, Eye, ShieldAlert, Award, FileText } from "lucide-react";

export default function EditorialPrecedents() {
  const [activeStep, setActiveStep] = useState(0);

  const [hoveredPrinciple, setHoveredPrinciple] = useState<number | null>(null);

  const aftermathTimeline = [
    {
      year: "1945",
      title: "Allied Liberation of Camps",
      desc: "Allied armies advancing into Germany and Poland discovered thousands of starving prisoners, mass graves, and active crematorium remains, exposing industrialized slaughter to the global public."
    },
    {
      year: "1945 – 1946",
      title: "The Nuremberg Trials",
      desc: "The International Military Tribunal prosecuted major Nazi commanders, declaring the SS and Gestapo criminal organizations, establishing that 'just obeying orders' is no defense for atrocities."
    },
    {
      year: "1945 – 1948",
      title: "The Displaced Persons Crisis",
      desc: "Over 250,000 Jewish survivors languished in refugee assembly zones within Germany and Austria, unable to return to destroyed hometowns due to lingering post-war antisemitism across Europe."
    },
    {
      year: "May 1948",
      title: "Foundation of the State of Israel",
      desc: "The United Nations voted to partition Palestine, leading to an independent sovereign state. Israel immediately legalized unlimited Jewish immigration, providing safe haven to thousands of survivors."
    }
  ];

  const currentTimelineData = aftermathTimeline[activeStep];

  return (
    <div className="relative py-12 px-4 sm:px-10 max-w-7xl mx-auto">
      {/* Editorial Introduction Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-zinc-800 pb-10 mb-12 gap-6">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-[#E63946] tracking-widest font-bold uppercase mb-2">
            TOPIC MODULE 05 // JP-1945-PRESENT
          </p>
          <h2 className="text-4xl sm:text-5xl font-black font-extreme tracking-tight text-white leading-none">
            LIBERATION & <span className="text-stroke-white text-zinc-600">PRECEDENT</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Camp liberation exposed the deep wounds of industrial genocide. From the ruins, the 
            International Military Tribunal established fundamental concepts of human rights law, 
            codifying 'Crimes Against Humanity' as legal precedent for global international justice.
          </p>
        </div>
        <div className="text-right font-mono text-xs text-zinc-500">
          <p>POSTWAR CHRONICLE DATABASE</p>
          <p className="text-[#FFB703]">TAP INTERVAL STOPS TO TRIGGER AFTERMATH LESSONS</p>
        </div>
      </div>

      {/* Split Screen Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Left Side: Nuremberg Trials Legislative Core Matrix */}
        <div className="lg:col-span-6 bg-[#151517] border border-zinc-800 p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle background grids */}
          <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-zinc-600 tracking-widest pointer-events-none uppercase">
            NUREMBERG JURIDICAL METADATA // CL-1945
          </div>

          <div className="space-y-6">
            <div className="inline-flex p-2.5 rounded-full bg-[#E63946]/10 border border-[#E63946]/20">
              <Scale className="w-5 h-5 text-[#E63946]" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-black font-extreme text-white leading-tight uppercase">
              THE JURIDICAL RECKONING
            </h3>

            <p className="text-zinc-400 text-sm leading-relaxed font-sans">
              Between November 1945 and August 1946, the International Military Tribunal sat in Nuremberg, 
              defining legal boundaries for crimes that previously lacked formal codes inside international treaties.
            </p>

            <div className="space-y-4 border-t border-zinc-800/80 pt-6">
              <span className="font-mono text-[10px] tracking-widest text-[#E63946] block uppercase font-black">
                NUREMBERG GLOBAL HUMAN RIGHTS POLICY DECK (HOVER TO EXPLORE)
              </span>
              
              <div className="space-y-3">
                {[
                  {
                    num: "PRINCIPLE I",
                    title: "Individual Responsibility",
                    desc: "Any person who commits an act which constitutes a crime under international law is responsible therefor and liable to punishment."
                  },
                  {
                    num: "PRINCIPLE III",
                    title: "No Sovereign Immunity",
                    desc: "The fact that a person acted as Head of State or responsible Government official does not relieve him from responsibility."
                  },
                  {
                    num: "PRINCIPLE IV",
                    title: "Moral Agency Escape Limits",
                    desc: "Acting pursuant to order of his Government or of a superior does not relieve responsibility, provided a moral choice was possible."
                  },
                  {
                    num: "PRINCIPLE VI",
                    title: "Universal Crimes Codified",
                    desc: "Codified Crimes against Peace, War Crimes, and Crimes against Humanity as universally prosecutable infractions."
                  }
                ].map((principle, idx) => {
                  const isHovered = hoveredPrinciple === idx;
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoveredPrinciple(idx)}
                      onMouseLeave={() => setHoveredPrinciple(null)}
                      className={`p-3.5 border transition-all duration-300 relative overflow-hidden cursor-crosshair select-none ${
                        isHovered 
                          ? "bg-[#1d1d20]/90 border-[#E63946] glow-accent" 
                          : "bg-[#111112]/50 border-zinc-900 hover:border-zinc-800"
                      }`}
                    >
                      {/* Left vertical visual marker */}
                      <div className={`absolute bottom-0 left-0 w-[3px] transition-all duration-300 ${isHovered ? "bg-[#E63946] h-full" : "bg-transparent h-0"}`} />

                      <motion.div
                        animate={{ 
                          x: isHovered ? 6 : 0,
                          y: isHovered ? -2 : 0,
                        }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="space-y-1"
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-[9px] tracking-widest text-[#FFB703] font-bold">
                            {principle.num}
                          </span>
                          <span className="font-mono text-[8px] text-zinc-600 uppercase">
                            NUR_COD_46 // SEC.{idx + 1}
                          </span>
                        </div>
                        <h4 className={`text-xs font-bold font-display uppercase transition-colors ${isHovered ? "text-[#E63946]" : "text-white"}`}>
                          {principle.title}
                        </h4>
                        <p className={`text-[11.5px] leading-relaxed transition-colors ${isHovered ? "text-zinc-200" : "text-zinc-500"}`}>
                          {principle.desc}
                        </p>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-[#E63946]/25 bg-[#E63946]/5 p-3.5 text-[10.5px] font-mono text-zinc-400 leading-relaxed rounded-sm flex items-start space-x-2">
            <span className="text-[#E63946] font-extrabold shrink-0 mt-0.5">[!] PRECEDENT:</span>
            <span>
              These principles established by United Nations Resolution 95(I) became the cornerstone 
              of modern human rights courts, including the ICC at The Hague.
            </span>
          </div>
        </div>

        {/* Right Side: Typographic Timeline Presentation Section */}
        <div className="lg:col-span-6 bg-[#1a1a1c]/30 border border-zinc-800/80 p-6 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-5 border-b border-zinc-800/80 mb-6">
              <span className="font-mono text-[9px] text-[#FFB703] tracking-widest block uppercase font-black">
                AFTERMATH TRANSITION TIMELINE
              </span>
              <span className="font-mono text-xs text-zinc-500 font-bold uppercase">
                NODE_05 // AP-1945
              </span>
            </div>

            {/* Select interval steps */}
            <div className="grid grid-cols-4 gap-2 mb-8">
              {aftermathTimeline.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`py-3 border text-center font-mono text-xs transition-all ${
                      isActive 
                        ? "bg-[#E63946] border-transparent text-white font-bold" 
                        : "bg-[#141416] border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300"
                    }`}
                    data-cursor="GOTO INTERV"
                  >
                    {step.year}
                  </button>
                );
              })}
            </div>

            {/* Timline Description details */}
            <div className="space-y-4">
              <motion.div
                key={`aftermathTitle-${activeStep}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center space-x-3"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-[#FFB703]" />
                <h4 className="text-xl sm:text-2xl font-black font-extreme text-white leading-tight uppercase">
                  {currentTimelineData.title}
                </h4>
              </motion.div>

              <motion.p
                key={`aftermathDesc-${activeStep}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-zinc-400 text-sm sm:text-base leading-relaxed font-sans"
              >
                {currentTimelineData.desc}
              </motion.p>
            </div>
          </div>

          {/* Visual decorative graphic representing resolution and memory */}
          <div className="mt-8 pt-6 border-t border-zinc-800/80 flex justify-between items-center">
            <div className="flex items-center space-x-3.5">
              <HeartHandshake className="w-5 h-5 text-[#FFB703] shrink-0" />
              <div className="text-[10px] font-mono text-zinc-500 uppercase leading-tight font-bold">
                <span>COLLECTIVE TRUST IN HUMAN RIGHTS DECLARATION</span>
                <span className="block text-zinc-300 text-[9px] font-normal font-sans mt-0.5 mt-0.5">EST. UN UNIVERSAL DECLARATION (DEC 10, 1948)</span>
              </div>
            </div>
            
            <span className="font-mono text-[9px] text-zinc-600 tracking-tighter">
              RESOLVE // COMPLETE
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
