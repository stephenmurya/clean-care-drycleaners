import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/site";

export function ServicesSection() {
  return (
    <section id="services" className="section-space">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Services"
          title="Professional care for every garment and household load"
          description="From everyday laundry to event outfits and household pieces, Cleancare keeps your items fresh, crisp, and ready to wear with dependable handling and polished finishing."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article key={service.title} className="card-surface p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold text-slate-950">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-[2rem] border border-emerald-100 bg-emerald-50/70 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-heading text-xl font-semibold text-slate-950">
              Need regular laundry support for your home or office?
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
              We handle scheduled pickups, staff uniforms, bedding, curtains, family loads, and
              other recurring cleaning needs with neat sorting and reliable communication.
            </p>
          </div>
          <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 sm:mt-0">
            Request a custom quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
