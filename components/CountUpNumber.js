"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function formatValue(value, decimals) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export default function CountUpNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1600,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) {
      return;
    }

    let frameId;
    const startedAt = performance.now();

    const animate = (timestamp) => {
      const elapsed = timestamp - startedAt;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplayValue(value * eased);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);

    return () => window.cancelAnimationFrame(frameId);
  }, [duration, isInView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {formatValue(displayValue, decimals)}
      {suffix}
    </span>
  );
}
