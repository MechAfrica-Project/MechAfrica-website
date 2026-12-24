import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone, Users } from "lucide-react";

import { siteConfig } from "@/content/site-config";
import { isContactTopic } from "@/lib/contact";
import { IMAGES } from "@/lib/images";
import { Container } from "@/components/site/Container";
import { ContactForm } from "@/components/marketing/ContactForm";
import { Cutout } from "@/components/marketing/motion/Cutout";
import { FadeIn } from "@/components/marketing/motion/FadeIn";
import { SlantedBand } from "@/components/marketing/SlantedBand";

export const metadata: Metadata = {
  title: "Contact | MechAfrica",
  description:
    "Contact MechAfrica for partnerships, support, and app access inquiries.",
};

const detailLink = "underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const { topic } = await searchParams;
  const defaultTopic = isContactTopic(topic) ? topic : "general";
  const { email, phone, address } = siteConfig.contact;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-white">
        {/* Two slanted slabs behind the agent. On wide screens they run off the right edge. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[86px] -z-10 h-[290px] md:top-[102px] bg-[#a7ec33] [clip-path:polygon(0_9vw,100%_0,100%_100%,0_100%)] lg:left-[54%] lg:top-auto lg:bottom-0 lg:h-[72%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-[314px] md:top-[330px] -z-10 bg-[#fffbe2] [clip-path:polygon(0_0,100%_6vw,100%_100%,0_100%)] lg:left-[54%] lg:top-auto lg:h-[calc(6vw+190px)] lg:bg-primary lg:[clip-path:polygon(0_0,100%_6vw,100%_100%,0_100%)]"
        />

        <Container className="relative pb-[calc(6vw+3rem)] pt-16 md:pt-24 lg:pb-[calc(6vw+3.5rem)] lg:pt-28">
          <Cutout
            src={IMAGES.marketing.cutoutFieldAgent}
            alt="MechAfrica field agent talking a request through, phone in hand"
            sizes="(min-width: 1280px) 420px, (min-width: 1024px) 375px, (min-width: 768px) 230px, 180px"
            priority
            from={70}
            drift={16}
            className="absolute right-2 top-11 w-[172px] sm:right-8 md:right-12 md:top-12 md:w-[230px] lg:-bottom-3 lg:right-4 lg:top-auto lg:w-[375px] xl:right-16 xl:w-[420px]"
          />
          <FadeIn className="relative lg:w-[56%]">
            <h1 className="font-serif text-[36px] font-bold leading-tight tracking-tight text-primary md:text-5xl">Let’s talk</h1>
            <p className="mt-3 max-w-[47%] text-[15px] leading-relaxed text-primary sm:max-w-[55%] lg:max-w-xl lg:text-lg">
              Use the form to send a partnership inquiry, get support, or ask about access methods.
            </p>
            <ContactForm defaultTopic={defaultTopic} className="mt-8 border-primary/10 shadow-xl shadow-primary/10 md:p-8" />
          </FadeIn>
        </Container>
      </section>

      <section className="relative isolate -mt-[6vw]" aria-labelledby="details-heading">
        <SlantedBand>
          <Container className="text-white">
            <h2 id="details-heading" className="font-serif text-[28px] font-bold leading-tight md:text-4xl">Other ways to reach us</h2>
            <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_1.6fr]">
              <div>
                <dt className="flex items-center gap-2.5 font-semibold"><Mail className="size-5 text-[#a7ec33]" aria-hidden="true" />Email</dt>
                <dd className="mt-2 text-[15px] text-white/90"><a href={`mailto:${email}`} className={detailLink}>{email}</a></dd>
              </div>
              <div>
                <dt className="flex items-center gap-2.5 font-semibold"><Phone className="size-5 text-[#a7ec33]" aria-hidden="true" />Phone</dt>
                <dd className="mt-2 text-[15px] text-white/90"><a href={`tel:${phone.replaceAll(" ", "")}`} className={detailLink}>{phone}</a></dd>
              </div>
              <div>
                <dt className="flex items-center gap-2.5 font-semibold"><MapPin className="size-5 text-[#a7ec33]" aria-hidden="true" />Office</dt>
                <dd className="mt-2 text-[15px] text-white/90">{address}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2.5 font-semibold"><Users className="size-5 text-[#a7ec33]" aria-hidden="true" />Agent access</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-white/90">
                  MechAfrica appoints sales agents and manages their accounts. Learn how field agents and sales agents support the network.{" "}
                  <Link className="font-semibold text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-white" href="/solutions/agents">Learn about agents</Link>
                </dd>
              </div>
            </dl>
          </Container>
        </SlantedBand>
      </section>
    </>
  );
}
