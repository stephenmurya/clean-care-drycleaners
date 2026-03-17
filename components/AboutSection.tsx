import Image from "next/image";
import { CheckCircle2, Sparkles } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/lib/site";

const aboutPoints = [
  "Your go-to professional laundry and dry cleaning service in Prince and Princess Estate, Kaura, Abuja.",
  "Spotless results with care for all fabrics, including aso-ebi, George, wrappers, delicates, and statement pieces.",
  "Convenient home and office pickup for clients who want premium care without extra stress.",
];

export function AboutSection() {
  return (
    <section className="section-space">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
              <div className="relative aspect-[4/5] min-h-[360px] w-full">
                <Image
                  src={siteConfig.aboutImage}
                  alt="Nigerian woman in elegant traditional attire representing special garment care"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 38vw"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent p-5">
                <span className="rounded-full bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900">
                  Special handling for traditional wear
                </span>
              </div>
            </div>

            <div className="absolute -right-2 top-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-soft sm:-right-8">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Premium fabric care
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-950">
                Aso-ebi, George, wrappers, lace
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="About Cleancare"
              title="Professional laundry care with the convenience Abuja clients need"
              description="Cleancare Dry Cleaners is your go-to professional laundry and dry cleaning service in Prince and Princess Estate, Kaura, Abuja. We deliver spotless results with care for all fabrics, including aso-ebi and delicate items, plus convenient home and office pickup."
              align="left"
            />

            <div className="mt-8 space-y-4">
              {aboutPoints.map((point) => (
                <div key={point} className="flex gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <p className="text-sm leading-7 text-slate-600">{point}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="card-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Best for
                </p>
                <p className="mt-2 font-heading text-lg font-semibold text-slate-950">
                  Professionals, families, events, and estate residents
                </p>
              </div>
              <div className="card-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Service style
                </p>
                <p className="mt-2 font-heading text-lg font-semibold text-slate-950">
                  Friendly, dependable, premium, and detail-focused
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
