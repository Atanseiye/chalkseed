import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ChalkSeed Initiative about donations, volunteering, partnerships, school support, parent questions, grants, and community learning programs."
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Connect with ChalkSeed Initiative."
        description="Use the form for volunteer interest, donations, partnerships, community referrals, parent questions, media, or grants."
        image="/images/digital-learning.png"
      />
      <section className="section-pad bg-chalk">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal>
            <SectionHeader
              eyebrow="Reach us"
              title="We would love to hear how you want to help children learn."
              description="ChalkSeed is based in Ekiti State, Nigeria, and works with communities, schools, volunteers, donors, and partners."
            />
            <div className="mt-8 grid gap-4">
              {[
                { icon: MapPin, title: "Location", text: "Ekiti State, Nigeria" },
                {
                  icon: Mail,
                  title: "Email",
                  text: "hello@chalkseedinitiative.org",
                  href: "mailto:cathrine.olusolaa@gmail.com"
                },
                { icon: Phone, title: "Phone", text: "+2347069196511" }
              ].map((item) => (
                <div key={item.title} className="flex gap-4 rounded-lg bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-skywash text-lagoon">
                    <item.icon aria-hidden="true" size={22} />
                  </div>
                  <div>
                    <h2 className="font-black text-ink">{item.title}</h2>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 inline-block text-ink/68 transition hover:text-lagoon"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <p className="mt-1 text-ink/68">{item.text}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
