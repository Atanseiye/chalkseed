import { impactStats } from "@/lib/site";
import { Reveal } from "@/components/reveal";

export function ImpactGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {impactStats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 0.06}>
          <div className="h-full rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
            <p className="text-4xl font-black text-lagoon">{stat.value}</p>
            <h3 className="mt-3 text-lg font-black text-ink">{stat.label}</h3>
            <p className="mt-2 text-sm leading-6 text-ink/68">{stat.detail}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
