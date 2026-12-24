/** Class names shared by the slanted marketing pages. */
export const focusRing = "outline-none focus-visible:outline-2 focus-visible:outline-offset-4";

export const limeButton = `inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[#a7ec33] px-6 text-sm font-semibold text-primary transition-colors hover:bg-[#b8f24e] ${focusRing} focus-visible:outline-white`;
export const greenButton = `inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-[#004c33] ${focusRing} focus-visible:outline-primary`;

export const sectionHeading = "font-serif text-[28px] font-bold leading-tight md:text-[32px] lg:text-[38px] xl:text-[44px]";

/** Image quality for large cut-outs and page photos. It must be listed in `images.qualities` in next.config.ts. */
export const PHOTO_QUALITY = 82;

/** Cuts the base of a photo at the top of a card on the same slope as the page. */
export const slantedPhotoBase = "[clip-path:polygon(0_0,100%_0,100%_calc(100%-1.75rem),0_100%)]";
