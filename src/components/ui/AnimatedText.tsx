"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  animation?: "fade" | "slide-up" | "letter" | "word" | "line";
  delay?: number;
  staggerDelay?: number;
  duration?: number;
  splitBy?: "char" | "word" | "line";
  once?: boolean;
}

export function AnimatedText({
  text,
  className,
  animation = "fade",
  delay = 0,
  staggerDelay = 50,
  duration = 600,
  splitBy = "char",
  once = true,
}: AnimatedTextProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [once]);

  // Split text based on splitBy prop
  const getSplitText = () => {
    if (splitBy === "char") {
      return text.split("").map((char, i) => ({
        char,
        key: `char-${i}`,
        delay: delay + i * staggerDelay,
        isSpace: false,
        isNewLine: false,
      }));
    } else if (splitBy === "word") {
      return text.split(" ").map((word, i) => ({
        char: word,
        key: `word-${i}`,
        delay: delay + i * staggerDelay,
        isSpace: true,
        isNewLine: false,
      }));
    } else if (splitBy === "line") {
      return text.split("\n").map((line, i) => ({
        char: line,
        key: `line-${i}`,
        delay: delay + i * staggerDelay,
        isSpace: false,
        isNewLine: true,
      }));
    }
    return [];
  };

  const splitItems = getSplitText();

  const getAnimationStyles = (_index: number, indexDelay: number) => {
    const baseDelay = delay + indexDelay;

    switch (animation) {
      case "fade":
        return {
          opacity: isVisible ? 1 : 0,
          transition: `opacity ${duration}ms ease-out ${baseDelay}ms`,
        };
      case "slide-up":
        return {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(20px)",
          transition: `opacity ${duration}ms ease-out ${baseDelay}ms, transform ${duration}ms ease-out ${baseDelay}ms`,
        };
      case "letter":
        return {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0) scale(1)" : "translateY(10px) scale(0.9)",
          transition: `opacity ${duration}ms ease-out ${baseDelay}ms, transform ${duration}ms cubic-bezier(0.34, 1.56, 0.64, 1) ${baseDelay}ms`,
        };
      default:
        return {
          opacity: isVisible ? 1 : 0,
          transition: `opacity ${duration}ms ease-out ${baseDelay}ms`,
        };
    }
  };

  return (
    <div ref={ref} className={cn("inline-block", className)}>
      <div className="flex flex-wrap">
        {splitItems.map((item, index) => (
          <span
            key={item.key}
            className={cn(
              "inline-block",
              item.isSpace && "whitespace-pre",
              item.isNewLine && "block w-full"
            )}
            style={getAnimationStyles(index, item.delay)}
          >
            {item.char}
          </span>
        ))}
      </div>
    </div>
  );
}

// Staggered reveal for multiple items
interface StaggerRevealProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  animation?: "fade" | "slide-up" | "scale" | "slide-left";
  once?: boolean;
}

export function StaggerReveal({
  children,
  className,
  staggerDelay = 100,
  animation = "slide-up",
  once = true,
}: StaggerRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [once]);

  const childrenArray = Array.isArray(children) ? children : [children];

  const getChildStyles = (index: number) => {
    const delay = index * staggerDelay;

    switch (animation) {
      case "fade":
        return {
          opacity: isVisible ? 1 : 0,
          transition: `opacity 600ms ease-out ${delay}ms`,
        };
      case "slide-up":
        return {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(30px)",
          transition: `opacity 600ms ease-out ${delay}ms, transform 600ms ease-out ${delay}ms`,
        };
      case "scale":
        return {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "scale(1)" : "scale(0.9)",
          transition: `opacity 600ms ease-out ${delay}ms, transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}ms`,
        };
      case "slide-left":
        return {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateX(0)" : "translateX(-30px)",
          transition: `opacity 600ms ease-out ${delay}ms, transform 600ms ease-out ${delay}ms`,
        };
      default:
        return {
          opacity: isVisible ? 1 : 0,
          transition: `opacity 600ms ease-out ${delay}ms`,
        };
    }
  };

  return (
    <div ref={ref} className={cn("flex flex-col", className)}>
      {childrenArray.map((child, index) => (
        <div
          key={index}
          className="inline-block"
          style={getChildStyles(index)}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
