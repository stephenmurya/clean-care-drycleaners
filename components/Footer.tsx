import { Facebook, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";

import { navItems, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="section-shell py-12">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-sky-500 text-white">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-xl font-semibold text-white">{siteConfig.name}</p>
                <p className="text-sm text-slate-400">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Premium dry cleaning and laundry service for Kaura, Prince and Princess Estate, and
              nearby Abuja neighborhoods. Clean finishing, careful handling, and pickup convenience.
            </p>
          </div>

          <div>
            <p className="font-heading text-lg font-semibold text-white">Quick links</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </a>
              ))}
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
                Facebook
              </a>
            </div>
          </div>

          <div className="space-y-4 text-sm text-slate-400">
            <div className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <p>{siteConfig.fullAddress}</p>
            </div>
            <div className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <div className="space-y-1">
                <a href={`tel:${siteConfig.phonePrimaryIntl}`} className="block hover:text-white">
                  {siteConfig.phonePrimaryDisplay}
                </a>
                <a href={`tel:${siteConfig.phoneSecondaryIntl}`} className="block hover:text-white">
                  {siteConfig.phoneSecondaryDisplay}
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <MessageCircle className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <a
                href={siteConfig.whatsappPrimary}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                WhatsApp for pickup scheduling
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
          Copyright {new Date().getFullYear()} Cleancare Dry Cleaners. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
