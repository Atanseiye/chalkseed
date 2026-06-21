import type { Metadata } from "next";
import { CalendarCheck, GraduationCap, HeartHandshake, UsersRound } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Volunteer with ChalkSeed Initiative as a tutor, reader, mentor, materials drive supporter, or community learning club helper."
};

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Volunteer"
        title="Give children the gift of steady encouragement."
        description="Volunteers help children read, practice lessons, use learning tools, and believe that their future can stretch beyond their environment."
        image="/images/reading-club.png"
      />
      <section className="section-pad bg-white">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="Volunteer roles"
              title="There is room for different gifts, schedules, and strengths."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                icon: GraduationCap,
                title: "Tutor",
                text: "Support literacy, numeracy, homework, and study confidence."
              },
              {
                icon: UsersRound,
                title: "Reading guide",
                text: "Lead read-aloud sessions and help children enjoy books."
              },
              {
                icon: HeartHandshake,
                title: "Mentor",
                text: "Listen, encourage, and help children connect learning to possibility."
              },
              {
                icon: CalendarCheck,
                title: "Program helper",
                text: "Assist with learning clubs, events, materials drives, and logistics."
              }
            ].map((role, index) => (
              <Reveal key={role.title} delay={index * 0.05}>
                <article className="h-full rounded-lg border border-ink/10 bg-chalk p-6">
                  <role.icon aria-hidden="true" className="text-lagoon" size={28} />
                  <h2 className="mt-5 text-xl font-black text-ink">{role.title}</h2>
                  <p className="mt-3 leading-7 text-ink/68">{role.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/contact" icon={<UsersRound size={18} />}>
              Start Volunteering
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="section-pad bg-skywash">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionHeader
              eyebrow="Volunteer form"
              title="Tell us how you would like to serve."
              description="Use the form for volunteer interest, training questions, community referrals, or group service inquiries."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
