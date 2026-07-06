"use client";

import Image from "next/image";
import { useState } from "react";
import type { FloorMap, FloorNumber } from "../config/srisavarindhiraFloorOverlays";

type FloorStackProps = {
  floors: FloorMap[];
  activeFloor: FloorNumber;
  onSelect: (floor: FloorNumber) => void;
};

const floorTints: Record<FloorNumber, string> = {
  1: "from-[#0477ff] via-[#0955d8] to-[#013ba7]",
  2: "from-[#10b981] via-[#06866d] to-[#064e3b]",
  3: "from-[#1d7cff] via-[#1556d8] to-[#0b38a7]",
  4: "from-[#f3123d] via-[#c90025] to-[#850017]",
  5: "from-[#bd1cff] via-[#8d16f6] to-[#5d13d1]"
};

type CardLayout = {
  x: number;
  y: number;
  rotate: number;
  skew: number;
  scale: number;
  shadow: number;
  exposure: string;
};

const cardLayout: CardLayout[] = [
  { x: 96, y: 100, rotate: -90, skew: -8, scale: 0.94, shadow: 10, exposure: "polygon(0 44%, 68% 44%, 100% 100%, 0 100%)" },
  { x: 72, y: 75, rotate: -66.5, skew: -7, scale: 0.955, shadow: 13, exposure: "polygon(0 42%, 72% 42%, 100% 100%, 0 100%)" },
  { x: 48, y: 50, rotate: -43, skew: -6, scale: 0.97, shadow: 16, exposure: "polygon(0 40%, 78% 40%, 100% 100%, 0 100%)" },
  { x: 24, y: 25, rotate: -19.5, skew: -5, scale: 0.985, shadow: 19, exposure: "polygon(0 35%, 86% 35%, 100% 100%, 0 100%)" },
  { x: 0, y: 0, rotate: 4, skew: -4, scale: 1, shadow: 22, exposure: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }
];

export default function FloorStack({ floors, activeFloor, onSelect }: FloorStackProps) {
  const [hoveredFloor, setHoveredFloor] = useState<FloorNumber | null>(null);

  const activeIndex = floors.findIndex((f) => f.floor === activeFloor);
  const activeFloorMap = floors[activeIndex] ?? floors[0];

  const handlePrevFloor = () => {
    if (activeIndex > 0) {
      onSelect(floors[activeIndex - 1].floor);
    }
  };

  const handleNextFloor = () => {
    if (activeIndex < floors.length - 1) {
      onSelect(floors[activeIndex + 1].floor);
    }
  };

  return (
    <>
      <div className="z-40 transition-all duration-500 fixed right-20 top-6 h-36 w-48 hidden sm:block">
        <div className="pointer-events-none absolute inset-0">
          {floors.map((floor, index) => {
            const isActive = activeFloor === floor.floor;
            const isHovered = hoveredFloor === floor.floor;
            const layout = cardLayout[index] ?? cardLayout[cardLayout.length - 1];
            const zIndex = floor.floor + (isHovered ? 20 : isActive ? 10 : 0);
            
            let xOffset = 0;
            let yOffset = 0;
            if (isActive) {
              const rad = ((layout.rotate - 90) * Math.PI) / 180;
              const distance = 50;
              xOffset = distance * Math.sin(rad);
              yOffset = -distance * Math.cos(rad);
            }

            const brightness = isActive ? 1.12 : 1;

            return (
              <div
                key={floor.floor}
                className="absolute left-1/2 top-1/2 overflow-hidden rounded-[1.55rem] border border-white/20 bg-slate-900 transition-transform duration-300 ease-out h-[86px] w-[150px]"
                style={{
                  zIndex: zIndex,
                  filter: `brightness(${brightness})`,
                  transform: `translate(-50%, -50%) translate(${layout.x + xOffset}px, ${layout.y + yOffset}px) rotate(${layout.rotate}deg) skewY(${layout.skew}deg) scale(${layout.scale})`,
                  transformOrigin: "center",
                  boxShadow: `0 ${layout.shadow}px ${layout.shadow * 1.7}px rgba(0, 0, 0, 0.46), 0 7px 0 rgba(1, 8, 38, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.24)`
                }}
              >
                <Image
                  src={floor.src}
                  alt={floor.label}
                  fill
                  sizes="150px"
                  className="object-cover opacity-24 saturate-150"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${floorTints[floor.floor]}`} />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.34),transparent_28%),linear-gradient(145deg,rgba(255,255,255,0.2),transparent_38%,rgba(0,0,0,0.22)_92%)]" />
                <div className="absolute bottom-0 left-5 right-3 h-2 rounded-b-[1.55rem] bg-black/24 blur-[1px]" />
                <div className="absolute bottom-0 right-0 top-7 w-4 bg-black/14" />
                <div className="absolute inset-0 rounded-[1.55rem] border border-white/18" />
                <div className="absolute left-7 top-5 text-white drop-shadow-[0_3px_9px_rgba(0,0,0,0.38)]">
                  <span className="block font-semibold leading-none tracking-normal text-lg">
                    {floor.label}
                  </span>
                </div>
                {isActive && (
                  <div className="absolute right-5 top-5 h-3 w-3 rounded-full bg-cyan-100 shadow-[0_0_18px_rgba(165,243,252,0.95)]" />
                )}
              </div>
            );
          })}
        </div>

        <div className="absolute inset-0">
          {floors.map((floor, index) => {
            const isActive = activeFloor === floor.floor;
            const isHovered = hoveredFloor === floor.floor;
            const layout = cardLayout[index] ?? cardLayout[cardLayout.length - 1];
            const zIndex = floor.floor + (isHovered ? 20 : isActive ? 10 : 0);
            
            let xOffset = 0;
            let yOffset = 0;
            if (isActive) {
              const rad = ((layout.rotate - 90) * Math.PI) / 180;
              const distance = 50;
              xOffset = distance * Math.sin(rad);
              yOffset = -distance * Math.cos(rad);
            }

            return (
              <button
                key={floor.floor}
                type="button"
                aria-label={floor.label}
                onClick={() => onSelect(floor.floor)}
                onFocus={() => setHoveredFloor(floor.floor)}
                onBlur={() => setHoveredFloor(null)}
                onMouseEnter={() => setHoveredFloor(floor.floor)}
                onMouseLeave={() => setHoveredFloor(null)}
                className="absolute left-1/2 top-1/2 rounded-[1.55rem] bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-cyan-100/90 h-[86px] w-[150px] transition-transform duration-300 ease-out"
                style={{
                  zIndex: zIndex + 10,
                  clipPath: isActive ? "none" : layout.exposure,
                  transform: `translate(-50%, -50%) translate(${layout.x + xOffset}px, ${layout.y + yOffset}px) rotate(${layout.rotate}deg) skewY(${layout.skew}deg) scale(${layout.scale})`,
                  transformOrigin: "center"
                }}
              >
                <span className="sr-only">{floor.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Arrow Navigation Controller */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 rounded-2xl border border-cyan-200/20 bg-[#08194f]/80 p-2 shadow-2xl backdrop-blur-md sm:hidden">
        {/* Down/Prev Button */}
        <button
          type="button"
          onClick={handlePrevFloor}
          disabled={activeIndex === 0}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200 border border-cyan-200/20 hover:bg-cyan-300/20 disabled:opacity-30 disabled:pointer-events-none transition"
          aria-label="Down Floor"
        >
          <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* Current Floor Label Indicator */}
        <div className="px-4 py-1 text-center min-w-[90px]">
          <span className="block text-[10px] uppercase tracking-wider text-cyan-200/50 leading-none">Floor</span>
          <span className="text-sm font-semibold text-white leading-none mt-1 block whitespace-nowrap">{activeFloorMap.label}</span>
        </div>

        {/* Up/Next Button */}
        <button
          type="button"
          onClick={handleNextFloor}
          disabled={activeIndex === floors.length - 1}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200 border border-cyan-200/20 hover:bg-cyan-300/20 disabled:opacity-30 disabled:pointer-events-none transition"
          aria-label="Up Floor"
        >
          <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </>
  );
}
