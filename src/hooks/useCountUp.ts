"use client";

import { useEffect, useState, useRef } from "react";

interface UseCountUpOptions {
  start?: number;
  end: number;
  duration?: number;
  delay?: number;
  decimals?: number;
  easing?: boolean;
}

export function useCountUp({
  start = 0,
  end,
  duration = 2000,
  delay = 0,
  decimals = 0,
  easing = true,
}: UseCountUpOptions) {
  const [count, setCount] = useState(start);
  const [isRunning, setIsRunning] = useState(false);
  const startTimeRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

  const animate = (currentTime: number) => {
    if (startTimeRef.current === null) {
      startTimeRef.current = currentTime;
    }

    const elapsed = currentTime - startTimeRef.current;
    const progress = Math.min(elapsed / duration, 1);

    const easedProgress = easing ? easeOutQuart(progress) : progress;
    const currentValue = start + (end - start) * easedProgress;

    setCount(Number(currentValue.toFixed(decimals)));

    if (progress < 1) {
      animationFrameRef.current = requestAnimationFrame(animate);
    } else {
      setCount(end);
    }
  };

  const startAnimation = () => {
    setIsRunning(true);
    startTimeRef.current = null;
    animationFrameRef.current = requestAnimationFrame(animate);
  };

  const reset = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    setCount(start);
    setIsRunning(false);
    startTimeRef.current = null;
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      startAnimation();
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [end, start, duration, delay]);

  return { count, isRunning, reset };
}
