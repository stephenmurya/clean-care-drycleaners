import { CheckCircle2 } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { benefits, stats } from "@/lib/site";

export function WhyChooseUsSection() {
  return (
    <section className="section-space bg-white">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Why choose us"
              title="Reliable garment care for busy Abuja living"
              description="Cleancare is built around quality, convenience, and trust, so your clothes come back clean, fresh, and professionally finished without the stress."
              align="left"
            />

            <div className="card-surface mt-8 p-6">
              <p className="font-heading text-xl font-semibold text-slate-950">What clients value most</p>
              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <p className="text-sm leading-7 text-slate-600">
                    Clear communication on turnaround times, pickup arrangements, and garment care.
                  </p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <p className="text-sm leading-7 text-slate-600">
                    Finishing that keeps shirts, suits, native wear, and occasion outfits looking sharp.
                  </p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <p className="text-sm leading-7 text-slate-600">
                    Pickup convenience that fits estate routines, work schedules, and family life.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article key={benefit.title} className="card-surface p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-slate-950">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{benefit.description}</p>
                </article>
              );
            })}

            <div className="card-surface p-6 sm:col-span-2">
              <div className="grid gap-4 md:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[1.5rem] bg-slate-50 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-heading text-lg font-semibold text-slate-950">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
