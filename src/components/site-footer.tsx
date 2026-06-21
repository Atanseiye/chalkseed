import Link from "next/link";
import { BookOpenCheck, Mail, MapPin, Phone } from "lucide-react";
import { navigation } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white">
      <div className="container-pad px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.8fr_0.8fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 font-black">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-seed text-ink">
                <BookOpenCheck aria-hidden="true" size={22} />
              </span>
              <span>
                ChalkSeed Initiative
                <span className="block text-sm font-semibold text-white/64">
                  Planting learning where opportunity is scarce.
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xl leading-7 text-white/70">
              We help children in underserved communities access reading support,
              mentorship, learning materials, and safe community learning opportunities.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.12em] text-seed">
              Explore
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md py-1 text-sm font-semibold text-white/72 transition hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.12em] text-seed">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/72">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
                Ekiti State, Nigeria
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
                hello@chalkseedinitiative.org
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
                +234 000 000 0000
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/12 pt-6 text-sm text-white/55">
          <p>
            Copyright {year} ChalkSeed Initiative. All rights reserved. Donation and
            partner buttons are placeholders until payment and CRM integrations are added.
          </p>
        </div>
      </div>
    </footer>
  );
}
