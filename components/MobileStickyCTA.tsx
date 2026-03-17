import { MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/lib/site";

export function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-20px_40px_-30px_rgba(15,23,42,0.4)] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-md gap-3">
        <a href={`tel:${siteConfig.phonePrimaryIntl}`} className="cta-secondary flex-1">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <a
          href={siteConfig.whatsappPrimary}
          target="_blank"
          rel="noreferrer"
          className="cta-primary flex-1"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
