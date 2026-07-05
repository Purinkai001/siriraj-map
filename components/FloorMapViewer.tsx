"use client";

import { useState } from "react";
import MapCanvas from "./MapCanvas";
import StatusCard from "./StatusCard";
import type { FloorMap, FloorOverlay } from "../config/srisavarindhiraFloorOverlays";

export default function FloorMapViewer({
  floorMap,
  overlays,
  aspectRatio
}: {
  floorMap: FloorMap;
  overlays: FloorOverlay[];
  aspectRatio: string;
}) {
  const [selectedOverlay, setSelectedOverlay] = useState<FloorOverlay | null>(null);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl items-center px-3 py-20">
      <MapCanvas
        src={floorMap.src}
        alt={floorMap.label}
        aspectRatio={aspectRatio}
        overlays={overlays}
        selectedId={selectedOverlay?.id}
        onSelect={setSelectedOverlay}
        onClear={() => setSelectedOverlay(null)}
      >
        {selectedOverlay && (
          <StatusCard
            name={selectedOverlay.name}
            queue={selectedOverlay.queue}
            estimatedTime={selectedOverlay.estimatedTime}
            x={selectedOverlay.x}
            y={selectedOverlay.y}
          />
        )}
      </MapCanvas>
    </div>
  );
}
