import type { Metadata } from "next";
import { BookOpen, Gift, HandHeart, Landmark, UsersRound } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = {
  title: "Donate and Support",
  description:
    "Support ChalkSeed Initiative through child sponsorship, learning materials, program partnership, volunteer support, or grants."
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate and Support"
        title="Your support can turn a simple learning need into a steady path forward."
        description="Donation buttons are placeholders for now, ready for a future payment integration when ChalkSeed is prepared to receive online gifts."
        image="/images/materials-drive.png"
      />
      <section className="section-pad bg-white">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="Ways to support"
              title="Give toward the practical things children need to learn."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                icon: HandHeart,
                title: "Support a Child",
                text: "Help provide reading support, tutoring, and mentoring."
              },
              {
                icon: BookOpen,
                title: "Fund Books",
                text: "Sponsor storybooks, exercise books, pencils, and learning kits."
              },
              {
                icon: UsersRound,
                title: "Sponsor a Club",
                text: "Help a community learning club run consistently."
              },
              {
                icon: Landmark,
                title: "Partner or Grant",
                text: "Work with ChalkSeed on education grants and local partnerships."
              }
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="h-full rounded-lg border border-ink/10 bg-chalk p-6">
                  <item.icon aria-hidden="true" className="text-coral" size={28} />
                  <h2 className="mt-5 text-xl font-black text-ink">{item.title}</h2>
                  <p className="mt-3 leading-7 text-ink/68">{item.text}</p>
                  <button
                    type="button"
                    className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-lagoon px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0f6a70]"
                  >
                    <Gift aria-hidden="true" size={17} />
                    Placeholder Button
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 rounded-lg bg-lagoon p-6 text-white sm:p-8">
            <h2 className="text-2xl font-black">Payment integration is intentionally pending.</h2>
            <p className="mt-3 max-w-3xl leading-8 text-white/82">
              This page is ready for Flutterwave, Paystack, Stripe, donor CRM, bank
              transfer instructions, or grant partner workflow when ChalkSeed chooses a
              donation system.
            </p>
            <div className="mt-6">
              <ButtonLink href="/contact" variant="light" icon={<Landmark size={18} />}>
                Discuss Partnership
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
