"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import FloorMapViewer from "../../components/FloorMapViewer";
import FloorStack from "../../components/FloorStack";
import {
  floorMapAspectRatio,
  srisavarindhiraFloorOverlays,
  srisavarindhiraFloors,
  type FloorNumber
} from "../../config/srisavarindhiraFloorOverlays";

export default function SrisavarindhiraPage() {
  const [activeFloor, setActiveFloor] = useState<FloorNumber | null>(null);

  const activeFloorMap = useMemo(
    () => srisavarindhiraFloors.find((floorMap) => floorMap.floor === activeFloor) ?? null,
    [activeFloor]
  );

  return (
    <main className="min-h-dvh px-3 py-5 sm:px-6">
      <Link
        href="/"
        className="fixed left-3 top-3 z-50 rounded-xl border border-cyan-200/30 bg-[#08194f]/80 px-3 py-2 text-sm font-medium text-cyan-50 backdrop-blur-md"
      >
        Back
      </Link>

      {activeFloorMap && (
        <FloorMapViewer
          floorMap={activeFloorMap}
          overlays={srisavarindhiraFloorOverlays[activeFloorMap.floor]}
          aspectRatio={floorMapAspectRatio}
        />
      )}

      <FloorStack
        floors={srisavarindhiraFloors}
        activeFloor={activeFloor}
        compact={activeFloor !== null}
        onSelect={setActiveFloor}
      />

      <div className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
        {srisavarindhiraFloors.map((floorMap) => (
          <Image key={floorMap.floor} src={floorMap.src} alt="" width={1024} height={1280} sizes="1024px" />
        ))}
      </div>
    </main>
  );
}
