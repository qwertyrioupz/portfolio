"use client";

import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type TechnologyItem = {
  name: string;
  icon: string;
};

type InfiniteMovingCardsProps = {
  items: TechnologyItem[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
};

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: InfiniteMovingCardsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const scroller = scrollerRef.current;

    if (!container || !scroller) {
      return;
    }

    /*
     * Prevent duplicate cloning during React Strict Mode
     * and Fast Refresh.
     */
    if (scroller.dataset.duplicated === "true") {
      setStart(true);
      return;
    }

    const scrollerContent = Array.from(scroller.children);

    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true) as HTMLElement;

      duplicatedItem.setAttribute("aria-hidden", "true");
      scroller.appendChild(duplicatedItem);
    });

    scroller.dataset.duplicated = "true";

    container.style.setProperty(
      "--animation-direction",
      direction === "left" ? "forwards" : "reverse",
    );

    const durations = {
      fast: "20s",
      normal: "40s",
      slow: "80s",
    };

    container.style.setProperty("--animation-duration", durations[speed]);

    setStart(true);
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 w-screen overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
        className,
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-5 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {items.map((item, index) => (
          <li
            key={`${item.name}-${index}`}
            className="relative flex w-[170px] shrink-0 flex-col items-center justify-center gap-4 rounded-2xl border border-slate-800 bg-[rgb(4,7,29)] px-5 py-7 md:w-[200px]"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/[0.08] bg-black-100 p-4">
              <img
                src={item.icon}
                alt={`${item.name} logo`}
                className="h-full w-full object-contain"
              />
            </div>

            <span className="text-center text-sm font-semibold text-white md:text-base">
              {item.name}
            </span>

            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-purple/10 via-transparent to-transparent" />
          </li>
        ))}
      </ul>
    </div>
  );
};
