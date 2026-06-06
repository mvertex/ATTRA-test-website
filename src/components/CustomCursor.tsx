import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const HOVER_SELECTORS =
  "a, button, [role='button'], input, textarea, select, label, [data-cursor='hover']";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Raw mouse coords — dot follows instantly
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Ring spring config: subtle lag for elegance
  const SPRING = { stiffness: 155, damping: 20, mass: 0.55 };
  const SPRING_FAST = { stiffness: 900, damping: 45, mass: 0.3 };

  const ringX = useSpring(mouseX, SPRING);
  const ringY = useSpring(mouseY, SPRING);
  const ringXFast = useSpring(mouseX, SPRING_FAST);
  const ringYFast = useSpring(mouseY, SPRING_FAST);

  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    // Only activate on fine-pointer (mouse) devices
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mqMotion.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mqMotion.addEventListener("change", onMqChange);

    setMounted(true);

    const onMove = (e: MouseEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      });
      setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element).closest(HOVER_SELECTORS);
      setHovered(!!el);
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setClicked(true);
    const onUp = () => setClicked(false);

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      mqMotion.removeEventListener("change", onMqChange);
    };
  }, [mouseX, mouseY]);

  // Hide native cursor via a style tag injected once
  useEffect(() => {
    if (!mounted) return;
    const style = document.createElement("style");
    style.id = "attra-cursor-hide";
    style.textContent = `
      @media (pointer: fine) {
        *, *::before, *::after { cursor: none !important; }
      }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, [mounted]);

  if (!mounted) return null;

  const activeRingX = reducedMotion ? ringXFast : ringX;
  const activeRingY = reducedMotion ? ringYFast : ringY;

  return (
    <>
      {/* ── Ring: lagged, expands on hover ── */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: activeRingX,
          y: activeRingY,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 99998,
          borderRadius: "50%",
          border: "1.5px solid #2865a4",
        }}
        animate={{
          width: hovered ? 54 : 36,
          height: hovered ? 54 : 36,
          opacity: visible ? (hovered ? 0.6 : 0.3) : 0,
          backgroundColor: hovered ? "rgba(40,101,164,0.07)" : "rgba(40,101,164,0)",
        }}
        transition={{
          width: { type: "spring", stiffness: 260, damping: 24 },
          height: { type: "spring", stiffness: 260, damping: 24 },
          opacity: { duration: 0.2 },
          backgroundColor: { duration: 0.22 },
        }}
      />

      {/* ── Dot: instant, shrinks on hover & click ── */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
          zIndex: 99999,
          borderRadius: "50%",
          backgroundColor: "#2865a4",
        }}
        animate={{
          width: clicked ? 6 : 8,
          height: clicked ? 6 : 8,
          scale: clicked ? 0.65 : hovered ? 0.45 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          width: { type: "spring", stiffness: 500, damping: 30 },
          height: { type: "spring", stiffness: 500, damping: 30 },
          scale: { type: "spring", stiffness: 480, damping: 26 },
          opacity: { duration: 0.15 },
        }}
      />
    </>
  );
}
