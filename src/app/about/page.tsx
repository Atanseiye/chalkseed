import type { Metadata } from "next";
import Image from "next/image";
import { Award, GraduationCap, MapPin, UsersRound } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { founderProfile, shortDescription } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about ChalkSeed Initiative, founder Catherine Olusola, and the community education model behind the nonprofit."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ChalkSeed"
        title="A community education initiative rooted in practical classroom experience."
        description={shortDescription}
      />
      <section className="section-pad bg-white">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeader
              eyebrow="Our story"
              title="ChalkSeed exists because talent is everywhere, but learning support is not."
              description="Many children have the curiosity and ability to grow, yet face barriers that make basic education harder than it should be. ChalkSeed responds with steady, community-based support: books, tutoring, mentoring, safe learning spaces, and adults who keep showing up."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-soft">
              <Image
                src="/images/chalkseed-hero.png"
                alt="Children writing in notebooks with a volunteer mentor"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section-pad bg-chalk">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="Founder"
              title={founderProfile.name}
              description={founderProfile.summary}
            />
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <div className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
                <div className="relative aspect-[3/4] bg-skywash">
                  <Image
                    src={founderProfile.image}
                    alt="Catherine Olusola, founder of ChalkSeed Initiative"
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    className="object-cover object-top"
                    priority={false}
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm font-bold uppercase tracking-[0.12em] text-coral">
                    {founderProfile.title}
                  </p>
                  <h2 className="mt-3 text-2xl font-black text-ink">
                    {founderProfile.name}
                  </h2>
                  <p className="mt-2 flex items-center gap-2 font-semibold text-ink/65">
                    <MapPin aria-hidden="true" size={18} />
                    {founderProfile.location}
                  </p>
                  <div className="mt-6 grid gap-3">
                    {[
                      { icon: GraduationCap, label: "25+ years in education" },
                      { icon: UsersRound, label: "1,700+ pupils impacted" },
                      { icon: Award, label: "Instructional leadership and mentorship" }
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 rounded-md bg-skywash p-3"
                      >
                        <item.icon aria-hidden="true" className="text-lagoon" size={21} />
                        <span className="font-bold text-ink">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {founderProfile.highlights.map((item, index) => (
                <Reveal key={item} delay={index * 0.05}>
                  <div className="h-full rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
                    <p className="text-lg font-bold leading-8 text-ink">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
