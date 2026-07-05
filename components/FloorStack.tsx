"use client";

import Image from "next/image";
import { useState } from "react";
import type { FloorMap, FloorNumber } from "../config/srisavarindhiraFloorOverlays";

type FloorStackProps = {
  floors: FloorMap[];
  activeFloor: FloorNumber | null;
  compact: boolean;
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

const fullCardLayout: CardLayout[] = [
  { x: 120, y: 124, rotate: -90, skew: -8, scale: 0.94, shadow: 18, exposure: "polygon(0 44%, 68% 44%, 100% 100%, 0 100%)" },
  { x: 90, y: 93, rotate: -66.5, skew: -7, scale: 0.955, shadow: 24, exposure: "polygon(0 42%, 72% 42%, 100% 100%, 0 100%)" },
  { x: 60, y: 62, rotate: -43, skew: -6, scale: 0.97, shadow: 30, exposure: "polygon(0 40%, 78% 40%, 100% 100%, 0 100%)" },
  { x: 30, y: 31, rotate: -19.5, skew: -5, scale: 0.985, shadow: 36, exposure: "polygon(0 35%, 86% 35%, 100% 100%, 0 100%)" },
  { x: 0, y: 0, rotate: 4, skew: -4, scale: 1, shadow: 42, exposure: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }
];

const compactCardLayout: CardLayout[] = [
  { x: 48, y: 50, rotate: -90, skew: -8, scale: 0.94, shadow: 10, exposure: "polygon(0 44%, 68% 44%, 100% 100%, 0 100%)" },
  { x: 36, y: 38, rotate: -66.5, skew: -7, scale: 0.955, shadow: 13, exposure: "polygon(0 42%, 72% 42%, 100% 100%, 0 100%)" },
  { x: 24, y: 25, rotate: -43, skew: -6, scale: 0.97, shadow: 16, exposure: "polygon(0 40%, 78% 40%, 100% 100%, 0 100%)" },
  { x: 12, y: 13, rotate: -19.5, skew: -5, scale: 0.985, shadow: 19, exposure: "polygon(0 35%, 86% 35%, 100% 100%, 0 100%)" },
  { x: 0, y: 0, rotate: 4, skew: -4, scale: 1, shadow: 22, exposure: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }
];

export default function FloorStack({ floors, activeFloor, compact, onSelect }: FloorStackProps) {
  const [hoveredFloor, setHoveredFloor] = useState<FloorNumber | null>(null);
  const layouts = compact ? compactCardLayout : fullCardLayout;

  return (
    <div
      className={`z-40 transition-all duration-500 ${
        compact
          ? "fixed right-2 top-3 h-36 w-48"
          : "fixed left-1/2 top-1/2 h-[300px] w-[380px] -translate-x-1/2 -translate-y-1/2 sm:h-[390px] sm:w-[500px]"
      }`}
    >
      <div className="pointer-events-none absolute inset-0">
        {floors.map((floor, index) => {
          const isActive = activeFloor === floor.floor;
          const isHovered = hoveredFloor === floor.floor;
          const layout = layouts[index] ?? layouts[layouts.length - 1];
          const lift = isHovered || isActive ? (compact ? -5 : -10) : 0;
          const brightness = isHovered || isActive ? 1.12 : 1;

          return (
            <div
              key={floor.floor}
              className={`absolute left-1/2 top-1/2 overflow-hidden rounded-[1.55rem] border border-white/20 bg-slate-900 transition-transform duration-300 ease-out ${
                compact ? "h-[86px] w-[150px]" : "h-[150px] w-[270px] sm:h-[190px] sm:w-[340px]"
              }`}
              style={{
                zIndex: floor.floor,
                filter: `brightness(${brightness})`,
                transform: `translate(-50%, -50%) translate(${layout.x}px, ${layout.y + lift}px) rotate(${layout.rotate}deg) skewY(${layout.skew}deg) scale(${layout.scale})`,
                transformOrigin: "center",
                boxShadow: `0 ${layout.shadow}px ${layout.shadow * 1.7}px rgba(0, 0, 0, 0.46), 0 7px 0 rgba(1, 8, 38, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.24)`
              }}
            >
              <Image
                src={floor.src}
                alt={floor.label}
                fill
                sizes={compact ? "150px" : "340px"}
                className="object-cover opacity-24 saturate-150"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${floorTints[floor.floor]}`} />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.34),transparent_28%),linear-gradient(145deg,rgba(255,255,255,0.2),transparent_38%,rgba(0,0,0,0.22)_92%)]" />
              <div className="absolute bottom-0 left-5 right-3 h-2 rounded-b-[1.55rem] bg-black/24 blur-[1px]" />
              <div className="absolute bottom-0 right-0 top-7 w-4 bg-black/14" />
              <div className="absolute inset-0 rounded-[1.55rem] border border-white/18" />
              <div className="absolute left-7 top-5 text-white drop-shadow-[0_3px_9px_rgba(0,0,0,0.38)]">
                <span className={`block font-semibold leading-none tracking-normal ${compact ? "text-lg" : "text-[2.65rem] sm:text-[3.35rem]"}`}>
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
          const layout = layouts[index] ?? layouts[layouts.length - 1];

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
              className={`absolute left-1/2 top-1/2 rounded-[1.55rem] bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-cyan-100/90 ${
                compact ? "h-[86px] w-[150px]" : "h-[150px] w-[270px] sm:h-[190px] sm:w-[340px]"
              }`}
              style={{
                zIndex: floor.floor + 10,
                clipPath: layout.exposure,
                transform: `translate(-50%, -50%) translate(${layout.x}px, ${layout.y}px) rotate(${layout.rotate}deg) skewY(${layout.skew}deg) scale(${layout.scale})`,
                transformOrigin: "center"
              }}
            >
              <span className="sr-only">{floor.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
