import * as React from "react";

import { cn } from "@/lib/utils";
import { SlantedBackground } from "@/components/marketing/SlantedBackground";

/**
 * A page section with a slanted top edge that overlaps the section above it.
 * The section above needs 6vw of spare space at its bottom, which every
 * SlantedSection already has, so they can simply be stacked.
 */
export function SlantedSection({
  high,
  background,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  /** Which side of the top edge is higher on the page. */
  high: "left" | "right";
  /** Background colour class. Keep it opaque: the sections overlap. */
  background: string;
}) {
  return (
    <section
      className={cn(
        "relative isolate -mt-[6vw] pb-[calc(6vw+3rem)] pt-[calc(6vw+2.5rem)] md:pb-[calc(6vw+4.5rem)] md:pt-[calc(6vw+3.5rem)]",
        className
      )}
      {...props}
    >
      <SlantedBackground high={high} className={cn("-z-10", background)} />
      {children}
    </section>
  );
}
