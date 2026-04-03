"use client";

import { useEffect, useState, useRef } from "react";
import { lerp } from "@/lib/utils";

interface UseCustomCursorOptions {
  lagFactor?: number;
  dotSize?: number;
  ringSize?: number;
}

export function useCustomCursor(options: UseCustomCursorOptions = {}) {
  const { lagFactor = 0.12, dotSize = 12, ringSize = 36 } = options;

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const animationFrameRef = useRef<number | null>(null);
  const ringRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Skip on touch devices
    if (typeof window !== "undefined" && "ontouchstart" in window) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseDown = () => {
      setIsClicking(true);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    // Smooth ring animation
    const animate = () => {
      ringRef.current.x = lerp(ringRef.current.x, position.x, lagFactor);
      ringRef.current.y = lerp(ringRef.current.y, position.y, lagFactor);
      setRingPosition({ x: ringRef.current.x, y: ringRef.current.y });
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [position.x, position.y, lagFactor]);

  return {
    position,
    ringPosition,
    isVisible,
    isClicking,
    dotSize,
    ringSize,
  };
}
