import type { Metadata } from "next";

import { siteConfig } from "@/content/site-config";
import { IMAGES } from "@/lib/images";
import { SolutionAppSection } from "@/components/marketing/SolutionAppSection";

export const metadata: Metadata = {
  title: "For Service Providers | MechAfrica",
  description:
    "Manage farm service jobs and source tractors and agricultural drones through MechAfrica Markets.",
};

export default function ServiceProvidersPage() {
  return (
    <SolutionAppSection
      heading="Service Provider App"
      heroImage={IMAGES.marketing.serviceProviderFactory}
      heroAlt="Agricultural service workshop with tractors and equipment"
      phoneImage={IMAGES.marketing.providersApp}
      phoneAlt="MechAfrica Service Provider App home screen"
      phoneWidth={447}
      phoneHeight={558}
      paragraphs={[
        "Receive farm service requests, schedule jobs, and manage your operators and equipment in one place.",
        "Ready to grow your business? Markets helps you source tractors and agricultural drones through specialist suppliers.",
        "Share what you need. A MechAfrica sales agent checks supplier availability and coordinates a quote before you decide.",
        "Confirm specifications, price, delivery and support terms before proceeding. Markets access is rolling out in phases.",
      ]}
      banner={{
        type: "qr",
        androidUrl: siteConfig.appLinks.provider.playStore,
        iosUrl: siteConfig.appLinks.provider.appStore,
      }}
    />
  );
}
