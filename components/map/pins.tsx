export type PinColor = "coral" | "navy" | "yellow";

/** Pin colours on the guide maps, shared by the map pins and the numbered cards. */
export const PIN_COLORS: Record<PinColor, { bg: string; fg: string }> = {
  coral: { bg: "#ff6f91", fg: "#2d1320" },
  navy: { bg: "#2d1320", fg: "#ffffff" },
  yellow: { bg: "#ff8a3d", fg: "#2d1320" },
};

/** The number badge on a card, in the same colour as its pin on the map. */
export function PinBadge({ n, color, className = "" }: { n: number; color: PinColor; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-extrabold shadow-[var(--shadow-soft)] ring-2 ring-white ${className}`}
      style={{ background: PIN_COLORS[color].bg, color: PIN_COLORS[color].fg }}
    >
      {n}
    </span>
  );
}
