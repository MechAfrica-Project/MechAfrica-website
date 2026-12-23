import { HomeHero } from "@/components/marketing/sections/home/Hero";
import { WhatWeDo } from "@/components/marketing/sections/home/WhatWeDo";
import { PartnersStrip } from "@/components/marketing/sections/home/PartnersStrip";
import { AvailableServices } from "@/components/marketing/sections/home/AvailableServices";
import { FocusCrops } from "@/components/marketing/sections/home/FocusCrops";
import { ServicesTicker } from "@/components/marketing/sections/home/ServicesTicker";
import { AppShowcase } from "@/components/marketing/sections/home/AppShowcase";
import { FieldStories } from "@/components/marketing/sections/home/FieldStories";
import { HomeFaq } from "@/components/marketing/sections/home/HomeFaq";

import { MarketsTeaser } from "@/components/marketing/MarketsTeaser";

export function HomePage() {
  return (
    <>
      <HomeHero />
      <WhatWeDo />
      <PartnersStrip />
      <MarketsTeaser />
      <AvailableServices />
      <FocusCrops />
      <AppShowcase />
      <FieldStories />
      <HomeFaq />
    </>
  );
}
