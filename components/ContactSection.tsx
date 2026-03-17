import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/lib/site";

const formAction = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? siteConfig.formAction;
const usesPlaceholderForm = formAction.includes("your-form-id");

export function ContactSection() {
  return (
    <section id="contact" className="section-space bg-white">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr]">
          <div>
            <SectionHeading
              eyebrow="Contact & location"
              title="Ready for pickup or a quick cleaning quote?"
              description="Reach Cleancare by call or WhatsApp, stop by the shop in Prince and Princess Estate, or send a quick inquiry through the form."
              align="left"
            />

            <div className="mt-8 space-y-4">
              <div className="card-surface p-6">
                <div className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-lg font-semibold text-slate-950">Visit the shop</p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{siteConfig.fullAddress}</p>
                  </div>
                </div>
              </div>

              <div className="card-surface p-6">
                <div className="flex gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-lg font-semibold text-slate-950">Call us</p>
                    <div className="mt-3 space-y-2 text-sm text-slate-600">
                      <a
                        href={`tel:${siteConfig.phonePrimaryIntl}`}
                        className="block font-semibold text-slate-900 hover:text-emerald-600"
                      >
                        {siteConfig.phonePrimaryDisplay}
                      </a>
                      <a
                        href={`tel:${siteConfig.phoneSecondaryIntl}`}
                        className="block hover:text-emerald-600"
                      >
                        {siteConfig.phoneSecondaryDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-surface p-6">
                <div className="flex gap-4">
                  <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-lg font-semibold text-slate-950">WhatsApp</p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <a
                        href={siteConfig.whatsappPrimary}
                        target="_blank"
                        rel="noreferrer"
                        className="cta-primary"
                      >
                        Primary line
                      </a>
                      <a
                        href={siteConfig.whatsappSecondary}
                        target="_blank"
                        rel="noreferrer"
                        className="cta-secondary"
                      >
                        Secondary line
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-surface p-6">
                <div className="flex gap-4">
                  <Clock3 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-lg font-semibold text-slate-950">Hours & service area</p>
                    <div className="mt-3 space-y-2 text-sm text-slate-600">
                      {siteConfig.hours.map((entry) => (
                        <p key={entry.day}>
                          <span className="font-semibold text-slate-900">{entry.day}:</span> {entry.value}
                        </p>
                      ))}
                      <p>
                        <span className="font-semibold text-slate-900">Service area:</span>{" "}
                        {siteConfig.serviceArea}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-surface overflow-hidden">
              <div className="border-b border-slate-200 px-6 py-5">
                <p className="font-heading text-xl font-semibold text-slate-950">Find us in Kaura, Abuja</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Easily locate Cleancare at Prince and Princess Estate for drop-offs, pickups, and
                  in-person inquiries.
                </p>
              </div>
              <iframe
                title="Cleancare Dry Cleaners location map"
                src={siteConfig.mapEmbedUrl}
                className="h-[320px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="card-surface p-6">
              <p className="font-heading text-xl font-semibold text-slate-950">Send a quick inquiry</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Let us know what you need cleaned and how best to reach you. WhatsApp is usually the
                fastest option for same-day coordination.
              </p>

              <form action={formAction} method="POST" className="mt-6 space-y-4">
                <input type="hidden" name="_subject" value="Cleancare website inquiry" />
                <input type="hidden" name="_captcha" value="false" />

                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-900">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="input-field"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-slate-900">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="input-field"
                    placeholder="e.g. 0906 777 5007"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-900">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="input-field resize-none"
                    placeholder="Tell us the items you want cleaned, pickup location, or preferred turnaround time."
                  />
                </div>

                <button type="submit" className="cta-primary w-full sm:w-auto">
                  Send inquiry
                </button>
              </form>

              {usesPlaceholderForm ? (
                <p className="mt-4 text-xs leading-6 text-slate-500">
                  Replace <code>NEXT_PUBLIC_FORMSPREE_ENDPOINT</code> with your live Formspree URL
                  before launch to receive submissions.
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
