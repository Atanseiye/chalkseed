import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  HandHeart,
  ShieldCheck,
  UsersRound
} from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { CTASection } from "@/components/cta-section";
import { ImpactGrid } from "@/components/impact-grid";
import { ProgramCard } from "@/components/program-card";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import {
  gallery,
  impactStats,
  programs,
  shortDescription,
  testimonials
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src="/images/chalkseed-hero.png"
          alt="Children learning with a volunteer mentor in a community classroom"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/78 to-ink/20" />
        <div className="container-pad flex min-h-[82svh] items-center px-5 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-md bg-white/12 px-3 py-2 text-sm font-bold text-seed backdrop-blur">
                <BookOpen aria-hidden="true" size={17} />
                ChalkSeed Initiative
              </p>
              <h1 className="balanced mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
                Planting learning where opportunity is scarce
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/84 sm:text-xl">
                {shortDescription}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/donate" icon={<HandHeart size={18} />}>
                  Support a Child
                </ButtonLink>
                <ButtonLink href="/volunteer" variant="light" icon={<UsersRound size={18} />}>
                  Volunteer
                </ButtonLink>
                <ButtonLink
                  href="/contact"
                  variant="outline"
                  className="border-white/35 bg-white/10 text-white hover:border-white hover:bg-white/16 hover:text-white"
                  icon={<ArrowRight size={18} />}
                >
                  Partner With Us
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white" id="problem">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeader
              eyebrow="The problem"
              title="Too many children are asked to learn without the support learning requires."
              description="A child may be enrolled in school and still lack books, reading help, homework support, mentorship, or a safe place to practice after class."
            />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              "Limited access to reading materials",
              "Gaps in basic literacy and numeracy",
              "Few safe community learning spaces"
            ].map((item, index) => (
              <Reveal key={item} delay={index * 0.07}>
                <div className="h-full rounded-lg border border-ink/10 bg-chalk p-5">
                  <ShieldCheck aria-hidden="true" className="text-leaf" size={26} />
                  <p className="mt-4 font-black leading-6 text-ink">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-skywash" id="solution">
        <div className="container-pad grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-soft">
              <Image
                src="/images/reading-club.png"
                alt="Children reading books with a volunteer mentor"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <SectionHeader
              eyebrow="Our solution"
              title="Community-based learning support that meets children where they are."
              description="ChalkSeed combines reading clubs, volunteer tutoring, mentorship, materials drives, and digital access so children can keep learning beyond the limits around them."
            />
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Safe and consistent learning clubs",
                "Practical support from trained volunteers",
                "Books and materials placed directly in children's hands",
                "Mentorship that builds confidence and aspiration"
              ].map((item) => (
                <div key={item} className="rounded-md bg-white px-4 py-3 font-bold text-ink">
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-chalk" id="programs">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="Key programs"
              title="Simple programs designed around children, families, and community trust."
              description="Each program can stand alone, but the greatest impact comes when children receive consistent support across reading, materials, mentoring, and safe practice time."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {programs.map((program, index) => (
              <Reveal key={program.title} delay={index * 0.04}>
                <ProgramCard program={program} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white" id="impact">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="Impact"
              title="Growing reach, one child and one community at a time."
              description="These placeholder figures create a clear impact frame for donors, partners, and grant reviewers while the initiative continues tracking verified outcomes."
            />
          </Reveal>
          <div className="mt-10">
            <ImpactGrid />
          </div>
        </div>
      </section>

      <section className="section-pad bg-chalk" id="testimonials">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="Voices"
              title="What community learning support can begin to change."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.06}>
                <figure className="h-full rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
                  <blockquote className="text-lg font-bold leading-8 text-ink">
                    "{testimonial.quote}"
                  </blockquote>
                  <figcaption className="mt-6 border-t border-ink/10 pt-4">
                    <p className="font-black text-lagoon">{testimonial.name}</p>
                    <p className="text-sm font-semibold text-ink/58">{testimonial.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white" id="gallery">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="Gallery"
              title="Learning should feel visible, safe, and possible."
              description="A quick look at the kinds of community learning moments ChalkSeed is building around children."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {gallery.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="overflow-hidden rounded-lg border border-ink/10 bg-chalk">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-black text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink/68">{item.caption}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />

      <section className="section-pad bg-chalk" id="contact">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal>
            <SectionHeader
              eyebrow="Contact"
              title="Start a conversation with ChalkSeed Initiative."
              description="Reach out about donations, volunteering, community partnerships, school support, grants, media, or parent questions."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {impactStats.slice(0, 2).map((stat) => (
                <div key={stat.label} className="rounded-lg bg-white p-5 shadow-sm">
                  <p className="text-3xl font-black text-lagoon">{stat.value}</p>
                  <p className="mt-1 font-bold text-ink">{stat.label}</p>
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
