import type { Metadata } from "next";
import Image from "next/image";
import { CTASection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { gallery } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View ChalkSeed Initiative learning scenes, reading clubs, materials drives, digital learning, and community tutoring moments."
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A visual home for learning moments, community care, and child confidence."
        description="These images provide polished placeholders for program storytelling while the initiative builds a verified field photo library."
        image="/images/chalkseed-hero.png"
      />
      <section className="section-pad bg-white">
        <div className="container-pad">
          <Reveal>
            <SectionHeader
              eyebrow="Learning in view"
              title="Program visuals ready for donors, partners, parents, and volunteers."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {gallery.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="overflow-hidden rounded-lg border border-ink/10 bg-chalk shadow-sm">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h2 className="text-xl font-black text-ink">{item.title}</h2>
                    <p className="mt-2 leading-7 text-ink/68">{item.caption}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
