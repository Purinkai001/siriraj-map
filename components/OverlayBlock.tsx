"use client";

type OverlayBlockProps = {
  label: string;
  x: string;
  y: string;
  width: string;
  height: string;
  active?: boolean;
  onClick: () => void;
};

export default function OverlayBlock({
  label,
  x,
  y,
  width,
  height,
  active = false,
  onClick
}: OverlayBlockProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={`absolute rounded-xl border transition duration-200 ${
        active
          ? "border-cyan-100 bg-cyan-200/35 shadow-[0_0_18px_rgba(125,211,252,0.45)]"
          : "border-cyan-200/40 bg-cyan-300/20"
      }`}
      style={{ left: x, top: y, width, height }}
    />
  );
}
