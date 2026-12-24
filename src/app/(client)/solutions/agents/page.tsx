import type { Metadata } from "next";

import { siteConfig } from "@/content/site-config";
import { IMAGES } from "@/lib/images";
import { SolutionAppSection } from "@/components/marketing/SolutionAppSection";

export const metadata: Metadata = {
  title: "For Agents | MechAfrica",
  description:
    "Field agents coordinate services. MechAfrica-appointed sales agents support produce sales and equipment sourcing through Markets.",
};

export default function AgentsPage() {
  return (
    <SolutionAppSection
      heading="Field agents & sales agents"
      heroImage={IMAGES.marketing.agents}
      heroAlt="Field agent coordinating with farmers"
      heroPosition="50% 12%"
      phoneImage={IMAGES.marketing.agentApp}
      phoneAlt="MechAfrica Agents App on a phone"
      phoneWidth={975}
      phoneHeight={975}
      paragraphs={[
        "Two roles. One connected network. Field agents help farmers and providers with onboarding, service coordination and follow-ups.",
        "Sales agents focus on Markets: verifying produce requests, coordinating buyer offers, and helping service providers source equipment.",
        "MechAfrica appoints and onboards sales agents. Accounts are managed by our team, with access matched to each role.",
        "Sales agents coordinate the commercial process. Service delivery and field supervision remain with the teams responsible for those jobs.",
      ]}
      banner={{
        type: "cta",
        href: siteConfig.appLinks.agents.contact,
        label: "Ask about agent access",
        heading: "Appointed by MechAfrica",
      }}
    />
  );
}
