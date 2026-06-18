import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import BentoGrid from "./components/BentoGrid";
import HorizontalTimeline from "./components/HorizontalTimeline";
import CampsMatrix from "./components/CampsMatrix";
import ArtifactCarousel from "./components/ArtifactCarousel";
import EditorialPrecedents from "./components/EditorialPrecedents";
import { TOPICS } from "./data";
import { Volume2, VolumeX, Radio, Maximize, Minimize } from "lucide-react";
import { playClickSound, playTransitionSound, playHoverTick, setMuteState } from "./utils/audio";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeTopicId, setActiveTopicId] = useState(1);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync mute state on change
  useEffect(() => {
    setMuteState(isMuted);
  }, [isMuted]);

  // Handle global mouse hover and click interactions for sound effect synthesis
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const clickable = target.closest("button, [role='button'], a, [data-cursor]");
      if (clickable) {
        playClickSound();
      }
    };

    const handleGlobalMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest("button, [role='button'], a, [data-cursor]");
      if (hoverable) {
        playHoverTick();
      }
    };

    document.addEventListener("click", handleGlobalClick);
    document.addEventListener("mouseover", handleGlobalMouseOver);
    return () => {
      document.removeEventListener("click", handleGlobalClick);
      document.removeEventListener("mouseover", handleGlobalMouseOver);
    };
  }, []);

  // Play slide transition chime
  useEffect(() => {
    if (!loading) {
      playTransitionSound();
    }
  }, [activeTopicId, loading]);

  // Listen to browser fullscreen changes to accurately synchronize exit state
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Clock tick
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setCurrentTime(date.toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
          setIsFullscreen(false);
        }
      }
    } catch (err) {
      console.error("Fullscreen API not allowed or supported on this viewport", err);
    }
  };

  const handleNextSlide = () => {
    if (activeTopicId < 5) {
      setActiveTopicId(activeTopicId + 1);
    } else {
      setActiveTopicId(1);
    }
  };

  const getYearForTopic = () => {
    switch (activeTopicId) {
      case 1: return "1933";
      case 2: return "1939";
      case 3: return "1941";
      case 4: return "1943";
      case 5: return "1945";
      default: return "1933";
    }
  };

  const currentTopic = TOPICS.find((t) => t.id === activeTopicId) || TOPICS[0];
  const nextChapterTitle = activeTopicId < 5 
    ? TOPICS[activeTopicId].title 
    : TOPICS[0].title;

  return (
    <>
      {/* Immersive Custom lerping Cursor */}
      <Cursor />

      {/* Starting Preloader overlay */}
      <AnimatePresence>
        {loading && (
          <Preloader onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Container */}
      <div className="h-screen w-full bg-[#111112] text-[#F5F5F7] flex flex-col overflow-hidden font-sans relative selection:bg-[#E63946] selection:text-white">
        
        {/* Solemn Background Grid Lines */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none opacity-40">
          <div className="absolute left-20 inset-y-0 w-[0.5px] bg-zinc-800/20" />
          <div className="absolute right-48 inset-y-0 w-[0.5px] bg-zinc-800/20" />
          <div className="absolute top-16 inset-x-0 h-[0.5px] bg-zinc-800/20" />
          <div className="absolute bottom-12 inset-x-0 h-[0.5px] bg-zinc-800/20" />
        </div>

        {/* TOP LEVEL NAVIGATION BAR */}
        <nav className="h-16 flex items-center justify-between px-8 border-b border-white/10 z-20 bg-[#111112]/95 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-8">
            <span className="font-mono text-[10px] tracking-widest text-[#E63946] font-bold">
              INDEX: 0{activeTopicId} // 05
            </span>
            <h1 className="font-display font-medium text-lg sm:text-xl tracking-tighter uppercase font-black">
              CHRONICLES<span className="text-stroke-white text-zinc-500 text-[11px] ml-1.5 uppercase font-mono">.V2</span>
            </h1>
          </div>

          {/* Interactive Navigation links */}
          <div className="hidden md:flex gap-6 lg:gap-10 font-mono text-[10px] uppercase tracking-widest">
            {TOPICS.map((topic) => {
              const isActive = activeTopicId === topic.id;
              return (
                <button
                  key={topic.id}
                  onClick={() => setActiveTopicId(topic.id)}
                  className={`transition-all hover:text-white relative py-1 uppercase ${
                    isActive ? "text-[#E63946] font-bold" : "text-zinc-500"
                  }`}
                  data-cursor={`CHAPTER 0${topic.id}`}
                >
                  {topic.slug.split("-")[0]}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#E63946]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            {/* Mode: Fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="flex items-center space-x-2 border border-zinc-800/80 px-2.5 py-1 text-zinc-500 hover:text-white transition-all bg-[#151517] font-mono text-[9px]"
              data-cursor={isFullscreen ? "EXIT FULLSCREEN" : "ENTER FULLSCREEN"}
            >
              {isFullscreen ? <Minimize className="w-3 h-3 text-[#E63946]" /> : <Maximize className="w-3 h-3 text-zinc-500" />}
              <span className="hidden md:inline font-bold uppercase">Fullscreen</span>
            </button>

            {/* Ambient sound drone */}
            <button 
              onClick={() => setIsMuted(!isMuted)} 
              className="flex items-center space-x-2 border border-zinc-800/80 px-2.5 py-1 text-zinc-500 hover:text-white transition-all bg-[#151517] font-mono text-[9px]"
              data-cursor={isMuted ? "PLAY SOUND" : "MUTE"}
            >
              {isMuted ? <VolumeX className="w-3 h-3 text-zinc-500" /> : <Volume2 className="w-3 h-3 text-[#E63946]" />}
              <span className="hidden sm:inline font-bold uppercase">Drone Hum</span>
            </button>

            {/* Time Indicator */}
            <div className="hidden sm:flex flex-col items-end text-right font-mono text-[10px]">
              <span className="text-zinc-500 uppercase">System clock</span>
              <span className="text-zinc-300 font-bold">{currentTime || "10:32 AM"}</span>
            </div>
          </div>
        </nav>

        {/* WORKSPACE MIDDLE STAGE CONTAINER */}
        <div className="flex-grow flex overflow-hidden relative z-10">
          
          {/* LEFT VERTICAL RAIL */}
          <aside className="w-20 border-r border-white/10 hidden md:flex flex-col justify-between py-8 items-center shrink-0 bg-[#111112]">
            <div className="[writing-mode:vertical-rl] rotate-180 font-mono text-[10px] tracking-[0.4em] opacity-40 uppercase select-none">
              Historical Digital Textbook System
            </div>
            <div className="flex flex-col gap-6 items-center">
              <div className="w-[1px] h-24 bg-white/10"></div>
              <motion.span 
                key={activeTopicId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-mono text-[13px] font-bold text-[#E63946] tracking-widest rotate-90"
              >
                {getYearForTopic()}
              </motion.span>
            </div>
          </aside>

          {/* MAIN DOCUMENTARY CONTENT VIEWPORT */}
          <main className="flex-1 flex flex-col relative overflow-y-auto scrollbar-none">
            <AnimatePresence mode="wait">
              <motion.section
                key={activeTopicId}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.85, 0, 0.15, 1] }}
                className="flex-1"
              >
                {activeTopicId === 1 && <BentoGrid />}
                {activeTopicId === 2 && <HorizontalTimeline />}
                {activeTopicId === 3 && <CampsMatrix />}
                {activeTopicId === 4 && <ArtifactCarousel />}
                {activeTopicId === 5 && <EditorialPrecedents />}
              </motion.section>
            </AnimatePresence>
          </main>

          {/* RIGHT CONTEXT STATUS RAIL */}
          <aside className="w-48 bg-[#111112] border-l border-white/10 hidden xl:flex flex-col justify-between shrink-0 select-none">
            {/* Top diagnostic timeline step status checkbox indicators */}
            <div className="p-6 border-b border-white/10">
              <span className="font-mono text-[10px] uppercase opacity-40 block mb-4 font-bold tracking-widest">
                Stage progression
              </span>
              <div className="space-y-3.5">
                <div className={`flex items-center gap-2.5 transition-opacity ${activeTopicId >= 1 ? "opacity-100" : "opacity-30"}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${activeTopicId >= 1 ? "bg-[#E63946]" : "bg-white/20"}`} />
                  <span className="font-mono text-[9px] uppercase tracking-wider">Registration</span>
                </div>
                <div className={`flex items-center gap-2.5 transition-opacity ${activeTopicId >= 2 ? "opacity-100" : "opacity-30"}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${activeTopicId >= 2 ? "bg-[#FFB703]" : "bg-white/20"}`} />
                  <span className="font-mono text-[9px] uppercase tracking-wider">Isolation</span>
                </div>
                <div className={`flex items-center gap-2.5 transition-opacity ${activeTopicId >= 3 ? "opacity-100" : "opacity-30"}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${activeTopicId >= 3 ? "bg-[#E63946]" : "bg-white/20"}`} />
                  <span className="font-mono text-[9px] uppercase tracking-wider">Logistics</span>
                </div>
                <div className={`flex items-center gap-2.5 transition-opacity ${activeTopicId >= 4 ? "opacity-100" : "opacity-30"}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${activeTopicId >= 4 ? "bg-[#FFB703]" : "bg-white/20"}`} />
                  <span className="font-mono text-[9px] uppercase tracking-wider">Resistance</span>
                </div>
                <div className={`flex items-center gap-2.5 transition-opacity ${activeTopicId >= 5 ? "opacity-100" : "opacity-30"}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${activeTopicId >= 5 ? "bg-[#E63946]" : "bg-white/20"}`} />
                  <span className="font-mono text-[9px] uppercase tracking-wider">Justice</span>
                </div>
              </div>
            </div>

            {/* Middle active tracking diagnostics */}
            <div className="p-6 flex-1 flex flex-col justify-end font-sans">
              <div className="mb-8">
                <span className="font-mono text-[44px] leading-none block text-stroke-white text-zinc-500 font-black">
                  0{activeTopicId}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#FFB703] font-bold block mt-1">
                  Active Chapter
                </span>
              </div>

              {/* Dynamic next slide trigger button */}
              <button 
                onClick={handleNextSlide}
                className="flex flex-col gap-2 items-start group hover:text-[#E63946] transition-colors text-left"
                data-cursor="NEXT SLIDE"
              >
                <span className="font-mono text-[10px] uppercase text-[#E63946] font-bold tracking-widest group-hover:translate-x-1.5 transition-transform block">
                  Next Slide →
                </span>
                <span className="font-display font-bold text-[11px] uppercase tracking-tight text-white group-hover:text-[#E63946] transition-colors line-clamp-2">
                  {nextChapterTitle}
                </span>
              </button>
            </div>
          </aside>
        </div>

        {/* BOTTOM GLOBAL PERSISTENT STATUS SEAMS & SOLID CRIMSON MARQUEE */}
        <footer className="h-12 bg-[#E63946] text-black flex items-center overflow-hidden z-40 relative select-none shrink-0">
          <div className="whitespace-nowrap flex gap-12 font-mono text-[11px] font-black uppercase tracking-[0.2em] animate-marquee-stream-fast">
            <span>Dachau // 1933</span>
            <span>•</span>
            <span>Nuremberg Legislation // 1935</span>
            <span>•</span>
            <span>Sachsenhausen // 1936</span>
            <span>•</span>
            <span>Buchenwald // 1937</span>
            <span>•</span>
            <span>Mauthausen // 1938</span>
            <span>•</span>
            <span>Ravensbrück // 1939</span>
            <span>•</span>
            <span>Warsaw Isolation // 1940</span>
            <span>•</span>
            <span>Auschwitz Pipeline // 1941</span>
            <span>•</span>
            <span>Wannsee Conference // 1942</span>
            <span>•</span>
            <span>Treblinka Uprising // 1943</span>
            <span>•</span>
            <span>Allied Liberation // 1945</span>
            <span>•</span>
            <span>Nuremberg Justice Trials // 1946</span>
            <span>•</span>
            
            {/* Duplicate for infinite loop speed protection */}
            <span>Dachau // 1933</span>
            <span>•</span>
            <span>Nuremberg Legislation // 1935</span>
            <span>•</span>
            <span>Sachsenhausen // 1936</span>
            <span>•</span>
            <span>Buchenwald // 1937</span>
            <span>•</span>
            <span>Mauthausen // 1938</span>
            <span>•</span>
            <span>Ravensbrück // 1939</span>
            <span>•</span>
            <span>Warsaw Isolation // 1940</span>
            <span>•</span>
            <span>Auschwitz Pipeline // 1941</span>
            <span>•</span>
            <span>Wannsee Conference // 1942</span>
            <span>•</span>
            <span>Treblinka Uprising // 1943</span>
            <span>•</span>
            <span>Allied Liberation // 1945</span>
            <span>•</span>
            <span>Nuremberg Justice Trials // 1946</span>
          </div>
        </footer>

        {/* Ambient audio player trigger (hidden) */}
        {!isMuted && (
          <audio 
            autoPlay 
            loop 
            src="https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav"
            className="hidden"
          />
        )}
      </div>
    </>
  );
}
