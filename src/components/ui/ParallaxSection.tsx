"use client";

import { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface ParallaxSectionProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  direction?: "up" | "down" | "left" | "right";
  disabled?: boolean;
}

export function ParallaxSection({
  children,
  className,
  speed = 0.5,
  direction = "up",
  disabled = false,
}: ParallaxSectionProps) {
  const [offset, setOffset] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disabled) return;

    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how far through the viewport the element is
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      const distanceFromCenter = elementCenter - viewportCenter;
      
      // Apply parallax offset
      setOffset(distanceFromCenter * speed * -1);
    };

    // Initial check
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, [speed, disabled]);

  const getTransform = () => {
    if (disabled) return "none";
    
    switch (direction) {
      case "up":
        return `translateY(${offset}px)`;
      case "down":
        return `translateY(${-offset}px)`;
      case "left":
        return `translateX(${offset}px)`;
      case "right":
        return `translateX(${-offset}px)`;
      default:
        return `translateY(${offset}px)`;
    }
  };

  return (
    <div
      ref={ref}
      className={cn(
        "will-change-transform transition-transform ease-out",
        isVisible ? "opacity-100" : "opacity-0",
        className
      )}
      style={{
        transform: getTransform(),
        transitionDuration: "0.1s",
      }}
    >
      {children}
    </div>
  );
}

// Floating animation wrapper
interface FloatingWrapperProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  duration?: number;
}

export function FloatingWrapper({
  children,
  className,
  intensity = 10,
  duration = 3,
}: FloatingWrapperProps) {
  return (
    <div
      className={cn("animate-float", className)}
      style={{
        animation: `float ${duration}s ease-in-out infinite`,
      }}
    >
      {children}
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-${intensity}px); }
        }
      `}</style>
    </div>
  );
}

// Scroll progress indicator
interface ScrollProgressProps {
  className?: string;
  color?: string;
  height?: number;
}

export function ScrollProgress({
  className,
  color = "#0057FF",
  height = 3,
}: ScrollProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollTop = window.scrollY;
      const progress = (scrollTop / scrollHeight) * 100;
      setProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn("fixed top-0 left-0 right-0 z-[100]", className)}
      style={{ height }}
    >
      <div
        className="h-full"
        style={{
          width: `${progress}%`,
          background: `linear-gradient(to right, ${color}, #00A3CC)`,
          transition: "width 0.1s ease-out",
        }}
      />
    </div>
  );
}
