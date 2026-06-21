"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenCheck, HandHeart, Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-chalk/92 backdrop-blur">
      <div className="container-pad flex min-h-16 items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 font-black text-ink"
          aria-label="ChalkSeed Initiative home"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-lagoon text-white">
            <BookOpenCheck aria-hidden="true" size={22} />
          </span>
          <span className="leading-tight">
            ChalkSeed
            <span className="block text-xs font-bold uppercase tracking-[0.12em] text-leaf">
              Initiative
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-white text-lagoon shadow-sm"
                    : "text-ink/72 hover:bg-white/70 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/donate"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-coral px-4 py-2 text-sm font-bold text-white transition hover:bg-[#cf5d43]"
          >
            <HandHeart aria-hidden="true" size={17} />
            Support
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-ink/12 bg-white text-ink lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-ink/10 bg-white px-5 py-4 shadow-soft lg:hidden">
          <nav className="grid gap-2" aria-label="Mobile navigation">
            {navigation.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-md px-3 py-3 text-base font-bold ${
                    active ? "bg-skywash text-lagoon" : "text-ink/75"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
