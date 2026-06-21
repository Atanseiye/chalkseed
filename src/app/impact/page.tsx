import type { Metadata } from "next";
import { BarChart3, BookOpenCheck, HandHeart } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { ImpactGrid } from "@/components/impact-grid";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "ChalkSeed Initiative impact numbers, community outcomes, testimonials, and learning support goals."
};

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact"
        title="Measuring reach while staying close to each child's learning journey."
        description="ChalkSeed tracks children reached, volunteers mobilized, communities served, and learning materials distributed as the work grows."
        image="/images/materials-drive.png"
      />
      <section className="section-pad bg-white">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="By the numbers"
              title="A clear placeholder impact frame ready for verified reporting."
              description="These figures can be updated as program records, grant reports, and field data mature."
            />
          </Reveal>
          <div className="mt-10">
            <ImpactGrid />
          </div>
        </div>
      </section>
      <section className="section-pad bg-skywash">
        <div className="container-pad grid gap-6 lg:grid-cols-3">
          {[
            {
              icon: BookOpenCheck,
              title: "Learning outcomes",
              text: "Reading confidence, homework readiness, numeracy practice, and stronger classroom participation."
            },
            {
              icon: HandHeart,
              title: "Community outcomes",
              text: "Parents, teachers, volunteers, and partners working together around children."
            },
            {
              icon: BarChart3,
              title: "Reporting outcomes",
              text: "Program data structured for donors, grant reviewers, school partners, and community accountability."
            }
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="h-full rounded-lg bg-white p-6 shadow-sm">
                <item.icon aria-hidden="true" className="text-coral" size={28} />
                <h2 className="mt-5 text-xl font-black text-ink">{item.title}</h2>
                <p className="mt-3 leading-7 text-ink/68">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section-pad bg-chalk">
        <div className="container-pad">
          <Reveal>
            <SectionHeader eyebrow="Testimonials" title="Signals from the community." />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.06}>
                <figure className="h-full rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
                  <blockquote className="text-lg font-bold leading-8 text-ink">
                    "{testimonial.quote}"
                  </blockquote>
                  <figcaption className="mt-6 text-sm font-bold text-lagoon">
                    {testimonial.name}, {testimonial.role}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
