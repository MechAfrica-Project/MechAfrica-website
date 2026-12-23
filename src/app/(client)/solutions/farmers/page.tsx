import type { Metadata } from "next";

import { siteConfig } from "@/content/site-config";
import { IMAGES } from "@/lib/images";
import { SolutionAppSection } from "@/components/marketing/SolutionAppSection";

export const metadata: Metadata = {
  title: "For Farmers | MechAfrica",
  description:
    "Request farm services and explore produce sales through MechAfrica Markets, with support from a sales agent.",
};

export default function FarmersPage() {
  return (
    <SolutionAppSection
      heading="Farmer's App"
      heroImage={IMAGES.marketing.farmField}
      heroAlt="Rows of young soya plants on a farm"
      phoneImage={IMAGES.marketing.farmersApp}
      phoneAlt="MechAfrica Farmers App home screen"
      phoneWidth={437}
      phoneHeight={571}
      paragraphs={[
        "Request the services your farm needs, from land preparation and planting to harvesting and transport.",
        "With Markets, share produce for sale: your crop, quantity, location and ready date. A sales agent verifies the request and coordinates offers from suitable buyers.",
        "Agree on price and transaction terms before proceeding. Markets is rolling out in phases; ask our team about access in your area.",
        "Use the Farmers App for available workflows. Existing farm services remain accessible through USSD on *928*123#. Markets support through USSD has not yet been announced.",
      ]}
      banner={{
        type: "qr",
        androidUrl: siteConfig.appLinks.farmer.playStore,
        iosUrl: siteConfig.appLinks.farmer.appStore,
      }}
    />
  );
}
