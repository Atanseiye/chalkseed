import type { Metadata } from "next";
import { Eye, Sprout, Target } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { mission, vision } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Mission",
  description:
    "ChalkSeed Initiative's mission and vision for bridging the education gap in underserved communities."
};

export default function MissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Mission"
        title="Planting the seed of learning where children need steady support."
        description={mission}
        image="/images/reading-club.png"
      />
      <section className="section-pad bg-white">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="What guides us"
              title="Mission, vision, and the values behind the work."
              description="ChalkSeed is built around the belief that community support can change a child's relationship with school, books, confidence, and possibility."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Mission",
                text: mission
              },
              {
                icon: Eye,
                title: "Vision",
                text: vision
              },
              {
                icon: Sprout,
                title: "Approach",
                text: "We start with practical needs, listen to the community, train volunteers, and create consistent learning routines children can trust."
              }
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="h-full rounded-lg border border-ink/10 bg-chalk p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-white text-lagoon">
                    <item.icon aria-hidden="true" size={24} />
                  </div>
                  <h2 className="mt-5 text-2xl font-black text-ink">{item.title}</h2>
                  <p className="mt-4 leading-8 text-ink/72">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad bg-skywash">
        <div className="container-pad grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {["Access", "Safety", "Consistency", "Dignity"].map((value, index) => (
            <Reveal key={value} delay={index * 0.05}>
              <div className="h-full rounded-lg bg-white p-6 shadow-sm">
                <h2 className="text-xl font-black text-lagoon">{value}</h2>
                <p className="mt-3 leading-7 text-ink/68">
                  Children deserve learning support that is close, respectful, reliable,
                  and designed around their real lives.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
