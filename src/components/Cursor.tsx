import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function Cursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [cursorText, setCursorText] = useState("");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs to add elegant lag (lerp effect)
  const springConfig = { damping: 30, stiffness: 350, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Disable custom cursor on mobile touch screens
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      setIsVisible(false);
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 12);
      cursorY.set(e.clientY - 12);
      
      if (!isVisible) setIsVisible(true);

      // Inspect hovered element for custom cursor attributes
      const target = e.target as HTMLElement;
      if (target) {
        // Find closest parent with data-cursor attribute
        const hoverable = target.closest("[data-cursor]") as HTMLElement;
        if (hoverable) {
          setIsHovered(true);
          const text = hoverable.getAttribute("data-cursor") || "";
          setCursorText(text);
        } else {
          setIsHovered(false);
          setCursorText("");
        }
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      style={{
        left: cursorXSpring,
        top: cursorYSpring,
      }}
      className="fixed pointer-events-none z-[9999] mix-blend-difference hidden md:flex items-center justify-center rounded-full"
      animate={{
        width: isHovered ? 84 : 20,
        height: isHovered ? 84 : 20,
        backgroundColor: isClicked ? "rgba(230, 57, 70, 0.9)" : isHovered ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 1)",
      }}
      transition={{
        width: { type: "spring", damping: 15, stiffness: 200 },
        height: { type: "spring", damping: 15, stiffness: 200 },
        backgroundColor: { duration: 0.15 }
      }}
    >
      {isHovered && cursorText && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-[9px] font-mono font-black tracking-widest text-[#111112] text-center px-1 select-none leading-none uppercase"
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
}
