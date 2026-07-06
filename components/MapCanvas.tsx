"use client";

import Image from "next/image";
import OverlayBlock from "./OverlayBlock";

export type CanvasOverlay = {
  id: string;
  name: string;
  x: string;
  y: string;
  width: string;
  height: string;
};

type MapCanvasProps<T extends CanvasOverlay> = {
  src: string;
  alt: string;
  aspectRatio: string;
  overlays: T[];
  selectedId?: string | null;
  onSelect: (overlay: T) => void;
  onClear: () => void;
  children?: React.ReactNode;
};

export default function MapCanvas<T extends CanvasOverlay>({
  src,
  alt,
  aspectRatio,
  overlays,
  selectedId,
  onSelect,
  onClear,
  children
}: MapCanvasProps<T>) {
  // Parse aspect ratio dynamically (e.g. "4 / 5" -> 0.8)
  const ratioParts = aspectRatio.split("/").map(Number);
  const ratio = ratioParts[0] / (ratioParts[1] || 1);

  return (
    <div className="fixed inset-0 w-screen h-screen bg-slate-950 flex items-center justify-center overflow-hidden" onClick={onClear}>
      <div
        className="relative select-none"
        style={{
          aspectRatio,
          width: `min(100vw, calc(100vh * ${ratio}))`,
          height: `min(100vh, calc(100vw / ${ratio}))`
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-contain select-none"
        />

        {overlays.map((overlay) => (
          <OverlayBlock
            key={overlay.id}
            label={overlay.name}
            active={overlay.id === selectedId}
            x={overlay.x}
            y={overlay.y}
            width={overlay.width}
            height={overlay.height}
            onClick={() => onSelect(overlay)}
          />
        ))}

        {children}
      </div>
    </div>
  );
}
