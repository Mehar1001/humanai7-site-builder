"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const smoothX = useSpring(x, { stiffness: 120, damping: 22, mass: 0.2 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 22, mass: 0.2 });

  useEffect(() => {
    const handleMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener("pointermove", handleMove);

    return () => window.removeEventListener("pointermove", handleMove);
  }, [x, y]);

  return <motion.div aria-hidden className="cursor-glow" style={{ x: smoothX, y: smoothY }} />;
}
