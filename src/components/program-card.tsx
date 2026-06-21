import {
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Laptop,
  PackageOpen,
  Sparkles,
  UsersRound
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Program, ProgramIcon } from "@/lib/site";

const iconMap: Record<ProgramIcon, LucideIcon> = {
  users: UsersRound,
  book: BookOpen,
  package: PackageOpen,
  chalkboard: GraduationCap,
  laptop: Laptop,
  sparkles: Sparkles
};

type ProgramCardProps = {
  program: Program;
  compact?: boolean;
};

export function ProgramCard({ program, compact = false }: ProgramCardProps) {
  const Icon = iconMap[program.icon] ?? HeartHandshake;

  return (
    <article className="group flex h-full flex-col rounded-lg border border-ink/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-leaf/35 hover:shadow-soft">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-skywash text-lagoon">
        <Icon aria-hidden="true" size={24} strokeWidth={2.3} />
      </div>
      <h3 className="text-xl font-black text-ink">{program.title}</h3>
      <p className="mt-3 leading-7 text-ink/72">{program.summary}</p>
      {!compact ? (
        <p className="mt-4 border-t border-ink/10 pt-4 text-sm leading-7 text-ink/65">
          {program.details}
        </p>
      ) : null}
    </article>
  );
}
