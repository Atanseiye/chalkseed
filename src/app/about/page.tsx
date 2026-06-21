import type { Metadata } from "next";
import Image from "next/image";
import {
  Award,
  BookOpenCheck,
  GraduationCap,
  HeartHandshake,
  MapPin,
  School,
  ShieldCheck,
  UsersRound
} from "lucide-react";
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

const achievementBadges = [
  { icon: GraduationCap, label: "25+ years in education" },
  { icon: UsersRound, label: "1,700+ pupils impacted" },
  { icon: Award, label: "Instructional leadership" },
  { icon: ShieldCheck, label: "Mentorship and discipline" }
];

const credibilityCards = [
  {
    icon: School,
    title: "Former Assistant Headmistress",
    text: "Community Primary School I, Ipao Ekiti."
  },
  {
    icon: GraduationCap,
    title: "25+ Years of Service",
    text: "Teaching, mentoring, classroom leadership, and school administration."
  },
  {
    icon: UsersRound,
    title: "1,700+ Pupils Reached",
    text: "Direct career impact through teaching and school leadership."
  },
  {
    icon: BookOpenCheck,
    title: "Community-Based Insight",
    text: "Practical understanding of public primary education and underserved families."
  }
];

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
      <section className="bg-chalk px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.14em] text-coral">
                FOUNDER
              </p>
              <h2 className="balanced mt-3 text-3xl font-black leading-tight text-ink sm:text-4xl">
                Meet Catherine Olusola
              </h2>
              <p className="mt-4 text-base leading-8 text-ink/72 sm:text-lg">
                Catherine Olusola is a retired senior education professional and
                founder of ChalkSeed Initiative, bringing decades of classroom
                leadership, mentorship, and community service into the work of helping
                children learn.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <Reveal>
              <article className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
                <div className="relative aspect-[4/5] bg-skywash sm:aspect-[3/4]">
                  <Image
                    src={founderProfile.image}
                    alt="Catherine Olusola, founder of ChalkSeed Initiative"
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    className="object-cover object-top"
                    priority={false}
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-2xl font-black text-ink">
                    {founderProfile.name}
                  </h3>
                  <p className="mt-1 font-bold text-lagoon">{founderProfile.title}</p>
                  <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-ink/65">
                    <MapPin aria-hidden="true" size={18} />
                    {founderProfile.location}
                  </p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {achievementBadges.map((item) => (
                      <div
                        key={item.label}
                        className="flex min-h-11 items-center gap-2 rounded-md border border-leaf/15 bg-skywash px-3 py-2"
                      >
                        <item.icon
                          aria-hidden="true"
                          className="shrink-0 text-lagoon"
                          size={17}
                        />
                        <span className="text-sm font-bold leading-5 text-ink">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>

            <div className="grid gap-4">
              <Reveal delay={0.06}>
                <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm sm:p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-seed/20 text-coral">
                    <HeartHandshake aria-hidden="true" size={22} />
                  </div>
                  <h3 className="mt-4 text-2xl font-black text-ink">
                    A lifetime of service, now planted in ChalkSeed.
                  </h3>
                  <div className="mt-4 space-y-4 text-base leading-8 text-ink/72">
                    <p>
                      Catherine Olusola founded ChalkSeed Initiative from a lifetime
                      of classroom experience and community service. After more than
                      25 years in public primary education, she has seen how many
                      children are full of talent but lack access to the books,
                      guidance, learning support, and encouragement they need to grow.
                    </p>
                    <p>
                      Through ChalkSeed, she is turning that experience into a
                      community-based learning model that supports children beyond the
                      classroom &mdash; with reading help, mentorship, school
                      materials, and safe learning spaces.
                    </p>
                  </div>
                </article>
              </Reveal>

              <div className="grid gap-3 sm:grid-cols-2">
                {credibilityCards.map((item, index) => (
                  <Reveal key={item.title} delay={0.08 + index * 0.04}>
                    <article className="flex gap-3 rounded-lg border border-ink/10 bg-white p-4 shadow-sm">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-skywash text-lagoon">
                        <item.icon aria-hidden="true" size={20} />
                      </div>
                      <div>
                        <h3 className="text-base font-black leading-6 text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-semibold leading-6 text-ink/65">
                          {item.text}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
