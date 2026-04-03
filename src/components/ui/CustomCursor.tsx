"use client";

import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";

interface CustomCursorProps {
  className?: string;
  dotSize?: number;
  ringSize?: number;
  ringColor?: string;
  dotColor?: string;
  blendMode?: string;
  lagFactor?: number;
}

export function CustomCursor({
  className,
  dotSize = 8,
  ringSize = 40,
  ringColor = "#0057FF",
  dotColor = "#0057FF",
  blendMode = "difference",
  lagFactor = 0.15,
}: CustomCursorProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    // Check if device supports hover (not touch device)
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest(
        "a, button, [role='button'], input, select, textarea, [tabindex]"
      );
      setIsHovering(!!isInteractive);
    };

    // Smooth animation loop for ring
    const animate = () => {
      setRingPosition((prev) => ({
        x: prev.x + (position.x - prev.x) * lagFactor,
        y: prev.y + (position.y - prev.y) * lagFactor,
      }));
      requestRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    requestRef.current = requestAnimationFrame(animate);

    // Hide cursor when leaving window
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [position, lagFactor]);

  // Don't render on touch devices
  if (typeof window !== "undefined" && 
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return null;
  }

  return (
    <>
      {/* Dot cursor */}
      <div
        className={cn(
          "fixed pointer-events-none z-[99999] rounded-full transition-transform duration-75",
          "mix-blend-difference",
          isVisible ? "opacity-100" : "opacity-0",
          className
        )}
        style={{
          width: dotSize,
          height: dotSize,
          backgroundColor: dotColor,
          left: position.x - dotSize / 2,
          top: position.y - dotSize / 2,
        }}
      />
      
      {/* Ring cursor */}
      <div
        className={cn(
          "fixed pointer-events-none z-[99998] rounded-full transition-all duration-200",
          isVisible ? "opacity-50" : "opacity-0",
          isHovering && "opacity-80",
          className
        )}
        style={{
          width: isHovering ? ringSize * 1.5 : ringSize,
          height: isHovering ? ringSize * 1.5 : ringSize,
          border: `1px solid ${ringColor}`,
          left: ringPosition.x - (isHovering ? ringSize * 0.75 : ringSize / 2),
          top: ringPosition.y - (isHovering ? ringSize * 0.75 : ringSize / 2),
          mixBlendMode: blendMode as React.CSSProperties["mixBlendMode"],
        }}
      />
    </>
  );
}

// Hook to use cursor in specific components
export function useCursorHover() {
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest(
        "a, button, [role='button'], .cursor-hover"
      );
      setIsHovering(!!isInteractive);
    };

    window.addEventListener("mouseover", handleMouseOver);
    return () => window.removeEventListener("mouseover", handleMouseOver);
  }, []);

  return isHovering;
}
