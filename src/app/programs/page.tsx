import type { Metadata } from "next";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { ProgramCard } from "@/components/program-card";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { programs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore ChalkSeed Initiative programs including community learning clubs, reading support, materials drives, tutoring, digital learning, and mentorship."
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Programs built for foundational learning, confidence, and continuity."
        description="From reading clubs to mentorship, each program is designed to make education support easier for children in underserved communities to access."
        image="/images/digital-learning.png"
      />
      <section className="section-pad bg-chalk">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="What we do"
              title="Six program pillars, one purpose: help children keep learning."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {programs.map((program, index) => (
              <Reveal key={program.title} delay={index * 0.04}>
                <ProgramCard program={program} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Choose a program to support and help it reach more children."
        description="Partners can sponsor learning clubs, reading materials, volunteer training, tutoring sessions, or digital learning access."
      />
    </>
  );
}
