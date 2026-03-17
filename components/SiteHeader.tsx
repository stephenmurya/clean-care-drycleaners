import { MessageCircle, Phone, Sparkles } from "lucide-react";

import { navItems, siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="section-shell">
        <div className="flex items-center justify-between gap-4 py-4">
          <a href="#home" className="flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-sky-500 text-white shadow-lg shadow-emerald-500/20">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-heading text-lg font-semibold text-slate-950">
                Cleancare
              </span>
              <span className="block truncate text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
                Dry Cleaning & Laundry
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-emerald-600"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <a href={`tel:${siteConfig.phonePrimaryIntl}`} className="cta-secondary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={siteConfig.whatsappPrimary}
              target="_blank"
              rel="noreferrer"
              className="cta-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Pickup
            </a>
          </div>

          <a href={`tel:${siteConfig.phonePrimaryIntl}`} className="cta-primary px-4 py-2.5 sm:hidden">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call
          </a>
        </div>

        <nav
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-4 md:hidden"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
