import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image = "/images/chalkseed-hero.png"
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink px-5 py-20 text-white sm:px-6 lg:px-8">
      <Image
        src={image}
        alt=""
        fill
        priority={false}
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/72" />
      <div className="container-pad">
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-seed">
          {eyebrow}
        </p>
        <h1 className="balanced mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-white/82">{description}</p>
      </div>
    </section>
  );
}
