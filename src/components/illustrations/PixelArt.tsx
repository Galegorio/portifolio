import { cn } from "@/lib/cn";

type PixelArtProps = {
  /** Rows of characters; each character maps to a fill class in `palette`. "." is empty. */
  rows: string[];
  palette: Record<string, string>;
  className?: string;
};

/** Renders a character map as crisp SVG pixels. Decorative. */
export function PixelArt({ rows, palette, className }: PixelArtProps) {
  const width = Math.max(...rows.map((r) => r.length));
  const height = rows.length;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      className={cn("h-auto w-full", className)}
    >
      {rows.flatMap((row, y) =>
        Array.from(row).map((char, x) =>
          palette[char] ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} className={palette[char]} />
          ) : null,
        ),
      )}
    </svg>
  );
}
