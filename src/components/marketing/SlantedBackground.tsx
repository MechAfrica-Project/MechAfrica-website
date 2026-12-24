import { cn } from "@/lib/utils";

/**
 * Section background with the site's slanted top edge. Give the section
 * `relative isolate -mt-[6vw]` so it overlaps the one above it: the slope is
 * then the only edge between two colours, with no straight seam to show through.
 * The slope follows the screen width, so the angle is the same on every device.
 */
export function SlantedBackground({
  high,
  className,
}: {
  /** Which side of the slope is higher on the page. */
  high: "left" | "right";
  className: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        clipPath:
          high === "right"
            ? "polygon(0 6vw, 100% 0, 100% 100%, 0 100%)"
            : "polygon(0 0, 100% 6vw, 100% 100%, 0 100%)",
      }}
    />
  );
}
