import Image from "next/image";
import { MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, Truck } from "lucide-react";

import { heroHighlights, siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden py-8 sm:py-10">
      <div className="section-shell">
        <div className="card-surface relative overflow-hidden bg-hero-glow px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
          <div className="absolute -left-24 top-12 h-52 w-52 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -right-20 bottom-8 h-56 w-56 rounded-full bg-sky-200/50 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <span className="eyebrow">Abuja premium laundry care</span>
              <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Cleancare Dry Cleaners
              </h1>
              <p className="mt-4 max-w-2xl text-lg font-medium text-emerald-700 sm:text-xl">
                {siteConfig.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Professional dry cleaning, laundry, pressing, and pickup service for busy homes and
                offices in Prince and Princess Estate, Kaura, Abuja. We keep your garments fresh,
                spotless, and handled with care.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={`tel:${siteConfig.phonePrimaryIntl}`} className="cta-primary">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {siteConfig.phonePrimaryDisplay}
                </a>
                <a
                  href={siteConfig.whatsappPrimary}
                  target="_blank"
                  rel="noreferrer"
                  className="cta-secondary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Now for Pickup
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="pill">
                  <Truck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Pickup & delivery available
                </span>
                <span className="pill">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Careful fabric handling
                </span>
                <span className="pill">
                  <Sparkles className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Express service options
                </span>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {heroHighlights.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/70 bg-white/75 p-4 shadow-sm">
                    <p className="text-sm leading-7 text-slate-600">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 rounded-[1.75rem] border border-slate-200/80 bg-white/90 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <p className="text-sm leading-6 text-slate-600">
                    First Gate, Drive 1, Plot C53, Shop CS70, Prince and Princess Estate, Kaura,
                    Abuja.
                  </p>
                </div>
                <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                  Mon-Sat: 8AM-6PM
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-soft">
                <div className="relative aspect-[4/5] min-h-[360px] w-full sm:min-h-[460px]">
                  <Image
                    src={siteConfig.heroImage}
                    alt="Black female professional holding freshly cleaned clothing on hangers"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent p-5">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900">
                      Spotless Every Time
                    </span>
                    <span className="rounded-full bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900">
                      We Care
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -left-2 bottom-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-soft sm:-left-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Popular service
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950">Free pickup in select areas</p>
              </div>

              <div className="absolute -right-2 top-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-soft sm:-right-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Special care
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950">
                  Aso-ebi, George & delicate fabrics
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
