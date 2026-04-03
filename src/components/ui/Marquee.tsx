"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: React.ReactNode[];
  speed?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  className?: string;
}

export function Marquee({
  items,
  speed = 30,
  direction = "left",
  pauseOnHover = true,
  className,
}: MarqueeProps) {
  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items];
  const duration = speed * items.length;

  return (
    <div
      className={cn(
        "overflow-hidden relative",
        className
      )}
    >
      <div
        className={cn(
          "flex gap-8",
          pauseOnHover && "group"
        )}
      >
        <style jsx>{`
          @keyframes marquee-left {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          @keyframes marquee-right {
            0% {
              transform: translateX(-50%);
            }
            100% {
              transform: translateX(0);
            }
          }

          .marquee-inner {
            animation: marquee-left ${duration}s linear infinite;
            will-change: transform;
          }

          .marquee-inner-reverse {
            animation: marquee-right ${duration}s linear infinite;
            will-change: transform;
          }

          .group:hover .pause {
            animation-play-state: paused;
          }
        `}</style>
        <div className={cn(
          "flex gap-8 marquee-inner whitespace-nowrap",
          direction === "right" && "marquee-inner-reverse"
        )}>
          {duplicatedItems.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
