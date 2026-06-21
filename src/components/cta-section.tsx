import { ArrowRight, HandHeart, UsersRound } from "lucide-react";
import { ButtonLink } from "@/components/button-link";

type CTASectionProps = {
  title?: string;
  description?: string;
};

export function CTASection({
  title = "Help plant learning in one more community.",
  description = "Your support can provide books, learning kits, tutoring sessions, and safe spaces where children can keep growing."
}: CTASectionProps) {
  return (
    <section className="section-pad bg-lagoon text-white">
      <div className="container-pad grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-seed">
            Support the work
          </p>
          <h2 className="balanced mt-3 max-w-3xl text-3xl font-black leading-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
            {description}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <ButtonLink href="/donate" variant="light" icon={<HandHeart size={18} />}>
            Support a Child
          </ButtonLink>
          <ButtonLink
            href="/volunteer"
            variant="outline"
            className="border-white/30 bg-white/10 text-white hover:border-white hover:bg-white/16 hover:text-white"
            icon={<UsersRound size={18} />}
          >
            Volunteer
          </ButtonLink>
          <ButtonLink
            href="/contact"
            variant="outline"
            className="border-white/30 bg-white/10 text-white hover:border-white hover:bg-white/16 hover:text-white"
            icon={<ArrowRight size={18} />}
          >
            Partner With Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
