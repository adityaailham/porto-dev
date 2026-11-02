"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HoveredSquare {
  id: string;
  x: number;
  y: number;
}

export function InteractiveGridBackground({
  width = 40,
  height = 40,
}: {
  width?: number;
  height?: number;
}) {
  const [mounted, setMounted] = useState(false);
  const [isInteractive, setIsInteractive] = useState(true);
  const [squares, setSquares] = useState<HoveredSquare[]>([]);
  const lastCellRef = useRef<string>("");
  const lastPosRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setIsInteractive(false);
      return;
    }

    const triggerCellAt = (clientX: number, clientY: number) => {
      lastPosRef.current = { x: clientX, y: clientY };

      const cellX = Math.floor(clientX / width) * width;
      const cellY = Math.floor(clientY / height) * height;
      const cellKey = `${cellX}-${cellY}`;

      if (cellKey === lastCellRef.current) return;
      lastCellRef.current = cellKey;

      const newSquare: HoveredSquare = {
        id: `${cellKey}-${Date.now()}`,
        x: cellX,
        y: cellY,
      };

      setSquares((prev) => {
        // Keep only the most recent 12 squares to ensure 60fps performance
        const next = [...prev.slice(-11), newSquare];
        return next;
      });
    };

    const scheduleTrigger = (clientX: number, clientY: number) => {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        triggerCellAt(clientX, clientY);
      });
    };

    const handlePointerDown = (e: PointerEvent) => {
      scheduleTrigger(e.clientX, e.clientY);
    };

    const handlePointerMove = (e: PointerEvent) => {
      scheduleTrigger(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        scheduleTrigger(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleScroll = () => {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null;
        const x = lastPosRef.current.x || window.innerWidth / 2;
        const y = lastPosRef.current.y || window.innerHeight / 2;
        triggerCellAt(x, y);
      });
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [width, height]);

  const removeSquare = useCallback((id: string) => {
    setSquares((prev) => prev.filter((sq) => sq.id !== id));
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{
        maskImage:
          "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)",
      }}
    >
      <svg className="absolute inset-0 h-full w-full">
        <defs>
          <pattern
            id="magic-interactive-grid"
            width={width}
            height={height}
            patternUnits="userSpaceOnUse"
            x="-1"
            y="-1"
          >
            <path
              d={`M.5 ${height}V.5H${width}`}
              fill="none"
              stroke="var(--grid-color)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        {/* Base Grid Pattern */}
        <rect width="100%" height="100%" fill="url(#magic-interactive-grid)" />

        {/* Interactive Hovered Squares */}
        {isInteractive && (
          <AnimatePresence>
            {squares.map((sq) => (
              <motion.rect
                key={sq.id}
                x={sq.x}
                y={sq.y}
                width={width - 1}
                height={height - 1}
                fill="var(--grid-hover-color)"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                onAnimationComplete={() => removeSquare(sq.id)}
              />
            ))}
          </AnimatePresence>
        )}
      </svg>
    </div>
  );
}

