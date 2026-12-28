import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  GOOGLE_BUSINESS_URL,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICES,
} from "@/data/site";
import { LOGO_ASSET_META } from "@/data/imageMeta";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(
    "Hello INDHU ENTERPRISES • Rajakal, I would like to get in touch regarding a structural steel project."
  );

  return (
    <footer className="bg-[#0B1F33] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="inline-block bg-white rounded-lg p-3 shadow-sm">
              <Image
                src={COMPANY_INFO.logoSrc}
                alt={COMPANY_INFO.logoAlt}
                width={225}
                height={75}
                sizes="(max-width: 640px) 168px, 225px"
                quality={90}
                loading="lazy"
                placeholder="blur"
                blurDataURL={LOGO_ASSET_META.blurDataURL}
                className="h-12 w-auto object-contain"
              />
            </div>

            <h2 className="mt-5 font-display text-xl font-bold tracking-wide uppercase text-white">
              {COMPANY_INFO.name}
            </h2>
            <p className="mt-2.5 text-sm text-white/75 leading-relaxed max-w-sm">
              Heavy Structural Steel Fabrication &amp; Erection Works based in
              Kallari Mount, Rajakal, Tamil Nadu, India—delivering industrial steel structures,
              frameworks, and roofing works with quality and precision.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#C83232]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#C83232]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#C83232]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#C83232] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={GOOGLE_BUSINESS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.address}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#C83232] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={PHONE_HREF}
                  className="font-semibold hover:text-white transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>

              <li className="pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#C83232] hover:bg-[#A82525] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>{COMPANY_INFO.address}</p>
        </div>
      </div>
    </footer>
  );
}
