"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AccordionContextValue {
  openItems: Set<string>;
  toggleItem: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null);

const useAccordionContext = () => {
  const context = React.useContext(AccordionContext);
  if (!context) {
    throw new Error("Accordion components must be used within an Accordion provider");
  }
  return context;
};

interface AccordionProps {
  type?: "single" | "multiple";
  defaultValue?: string | string[];
  collapsible?: boolean;
  children: React.ReactNode;
  className?: string;
}

function Accordion({
  type = "single",
  defaultValue,
  collapsible = true,
  children,
  className,
}: AccordionProps) {
  const [openItems, setOpenItems] = React.useState<Set<string>>(() => {
    if (defaultValue) {
      const initial = Array.isArray(defaultValue) ? defaultValue : [defaultValue];
      return new Set(initial);
    }
    return new Set();
  });

  const toggleItem = React.useCallback(
    (value: string) => {
      setOpenItems((prev) => {
        const next = new Set(prev);
        if (next.has(value)) {
          if (collapsible) {
            next.delete(value);
          }
        } else {
          if (type === "single") {
            next.clear();
          }
          next.add(value);
        }
        return next;
      });
    },
    [type, collapsible]
  );

  return (
    <AccordionContext.Provider value={{ openItems, toggleItem }}>
      <div className={cn("space-y-4", className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

function AccordionItem({ value, children, className }: AccordionItemProps) {
  const { openItems } = useAccordionContext();
  const isOpen = openItems.has(value);
  const contentId = `accordion-content-${value}`;

  return (
    <div className={cn(isOpen && "bg-blue-50/50 border-blue-200", "bg-white border border-slate-200 rounded-2xl px-6", className)}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<{ isOpen: boolean; value: string; id?: string }>, {
              isOpen,
              value,
              id: contentId,
            })
          : child
      )}
    </div>
  );
}

interface AccordionTriggerProps {
  children: React.ReactNode;
  className?: string;
  isOpen?: boolean;
  value?: string;
}

function AccordionTrigger({ children, className, isOpen, value }: AccordionTriggerProps) {
  const { toggleItem } = useAccordionContext();
  const contentId = value ? `accordion-content-${value}` : undefined;

  return (
    <button
      type="button"
      onClick={() => value && toggleItem(value)}
      aria-expanded={isOpen}
      aria-controls={contentId}
      className={cn(
        "flex items-center justify-between w-full text-left font-medium transition-colors py-5 text-slate-900 hover:text-blue-600",
        className
      )}
    >
      {children}
      <svg
        className={cn(
          "w-4 h-4 text-slate-400 transition-transform duration-200",
          isOpen && "rotate-180"
        )}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}

interface AccordionContentProps {
  children: React.ReactNode;
  className?: string;
  isOpen?: boolean;
  id?: string;
}

function AccordionContent({ children, className, isOpen, id }: AccordionContentProps) {
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [height, setHeight] = React.useState<number | undefined>(undefined);

  React.useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div
      id={id}
      className={cn(
        "overflow-hidden transition-all duration-300 ease-out",
        className
      )}
      style={{ height: isOpen ? height : 0 }}
      role="region"
    >
      <div ref={contentRef} className="pb-5 text-slate-600">
        {children}
      </div>
    </div>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
