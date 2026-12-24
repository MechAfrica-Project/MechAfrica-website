import type { StaticImageData } from "next/image";

import homeHero from "../../public/images/marketing/home-hero.png";
import farmers from "../../public/images/marketing/farmers.png";
import providers from "../../public/images/marketing/providers.png";
import agents from "../../public/images/marketing/agents.png";
import bagging from "../../public/images/marketing/bagging.png";
import fertilization from "../../public/images/marketing/fertilization.png";
import harrowing from "../../public/images/marketing/harrowing.png";
import impact from "../../public/images/marketing/impact.png";
import onboarding from "../../public/images/marketing/onboarding.png";
import ussd from "../../public/images/marketing/ussd.png";
import logistics from "../../public/images/marketing/logistics.png";
import cutoutFieldAgent from "../../public/images/marketing/cutouts/field-agent.webp";
import cutoutOperator from "../../public/images/marketing/cutouts/operator.webp";
import cutoutPartners from "../../public/images/marketing/cutouts/partners-crate.webp";
import cutoutUssdPhone from "../../public/images/marketing/cutouts/ussd-phone.webp";
import tractorField from "../../public/images/marketing/tractor-harrow.webp";
import drone from "../../public/images/marketing/drone.png";
import farmersApp from "../../public/images/marketing/apps/farmers-phone.webp";
import farmField from "../../public/images/marketing/farmField.png";
import harvesting from "../../public/images/marketing/harvesting.png";
import homeFarmer from "../../public/images/marketing/homeFarmer.png";
import homeTractor from "../../public/images/marketing/homeTractor.png";
import marketsAgent from "../../public/images/marketing/markets/sales-agent.webp";
import marketsDrone from "../../public/images/marketing/markets/sprayer-drone.webp";
import marketsFarmer from "../../public/images/marketing/markets/farmer-maize.webp";
import marketsField from "../../public/images/marketing/markets/maize-field.webp";
import marketsTractor from "../../public/images/marketing/markets/tractor.webp";
import mechAppHomeScreen from "../../public/images/marketing/apps/welcome-phone.webp";
import planting from "../../public/images/marketing/planting.png";
import ploughing from "../../public/images/marketing/ploughing.png";
import providersApp from "../../public/images/marketing/apps/providers-phone.webp";
import ripping from "../../public/images/marketing/ripping.png";
import serviceProviderFactory from "../../public/images/marketing/serviceProviderFactory.png";
import spraying from "../../public/images/marketing/spraying.png";
import stories from "../../public/images/marketing/stories.png";
import threshing from "../../public/images/marketing/threshing.png";
import transportation from "../../public/images/marketing/transportation.png";
import agentApp from "../../public/images/marketing/apps/agents-phone.webp";

export type MarketingImageKey =
  | "homeHero"
  | "farmers"
  | "providers"
  | "agents"
  | "bagging"
  | "fertilization"
  | "harrowing"
  | "impact"
  | "onboarding"
  | "ussd"
  | "logistics"
  | "cutoutFieldAgent"
  | "cutoutOperator"
  | "cutoutPartners"
  | "cutoutUssdPhone"
  | "tractorField"
  | "drone"
  | "farmersApp"
  | "farmField"
  | "harvesting"
  | "homeFarmer"
  | "homeTractor"
  | "marketsAgent"
  | "marketsDrone"
  | "marketsFarmer"
  | "marketsField"
  | "marketsTractor"
  | "mechAppHomeScreen"
  | "planting"
  | "ploughing"
  | "providersApp"
  | "ripping"
  | "serviceProviderFactory"
  | "spraying"
  | "stories"
  | "threshing"
  | "transportation"
  | "agentApp";

export const IMAGES: {
  marketing: Record<MarketingImageKey, StaticImageData>;
} = {
  marketing: {
    homeHero,
    farmers,
    providers,
    agents,
    bagging,
    fertilization,
    harrowing,
    impact,
    onboarding,
    ussd,
    logistics,
    cutoutFieldAgent,
    cutoutOperator,
    cutoutPartners,
    cutoutUssdPhone,
    tractorField,
    drone,
    farmersApp,
    farmField,
    harvesting,
    homeFarmer,
    homeTractor,
    marketsAgent,
    marketsDrone,
    marketsFarmer,
    marketsField,
    marketsTractor,
    mechAppHomeScreen,
    planting,
    ploughing,
    providersApp,
    ripping,
    serviceProviderFactory,
    spraying,
    stories,
    threshing,
    transportation,
    agentApp,
  },
};
