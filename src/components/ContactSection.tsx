"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  GOOGLE_BUSINESS_URL,
  GOOGLE_MAPS_EMBED_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICES,
} from "@/data/site";

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  fullName: "",
  phone: "",
  email: "",
  service: SERVICES[0].title,
  description: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }

    const digits = form.phone.replace(/\D/g, "");
    if (!digits || digits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.service.trim()) {
      nextErrors.service = "Please select a service.";
    }

    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description =
        "Please provide brief details about your structural steel requirement (at least 10 characters).";
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = [
      "New Project Enquiry — INDHU ENTERPRISES • Rajakal",
      "",
      `Full Name: ${form.fullName.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Email Address: ${form.email.trim()}`,
      `Service Required: ${form.service.trim()}`,
      `Project Description: ${form.description.trim()}`,
    ].join("\n");

    const whatsappUrl = buildWhatsAppUrl(message);
    const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = whatsappUrl;
    }
  };

  const directWhatsAppHref = buildWhatsAppUrl(
    "Hello INDHU ENTERPRISES • Rajakal, I would like to enquire about your structural steel fabrication and erection services."
  );

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#F3F6F8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#C83232]">
              Contact &amp; Enquiry
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-[#102A43] leading-[1.08]">
              Connect With Our Engineering Team
            </h2>
            <p className="mt-4 text-base text-[#102A43]/75 leading-relaxed">
              Reach out directly by phone or WhatsApp, or submit your project
              specifications using the enquiry form to start a direct WhatsApp
              conversation with our team.
            </p>

            {/* Contact Info Cards */}
            <div className="mt-8 space-y-4">
              <div className="rounded-xl bg-white border border-[#102A43]/10 p-5 shadow-sm flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#102A43] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-tech text-xs uppercase tracking-wider text-[#315B7D] font-semibold">
                    Office &amp; Operations
                  </p>
                  <p className="mt-1 font-semibold text-[#102A43]">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="text-sm text-[#102A43]/75">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <a
                href={PHONE_HREF}
                className="rounded-xl bg-white border border-[#102A43]/10 hover:border-[#315B7D] p-5 shadow-sm flex items-start gap-4 transition-colors group"
              >
                <div className="w-11 h-11 rounded-lg bg-[#315B7D] group-hover:bg-[#102A43] text-white flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-tech text-xs uppercase tracking-wider text-[#315B7D] font-semibold">
                    Direct Phone
                  </p>
                  <p className="mt-1 text-lg font-bold text-[#102A43] group-hover:text-[#315B7D] transition-colors">
                    {PHONE_DISPLAY}
                  </p>
                  <p className="text-xs text-[#102A43]/65">
                    Tap to call directly
                  </p>
                </div>
              </a>

              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#102A43] hover:bg-[#0B1F33] text-white p-5 shadow-md flex items-center justify-between gap-4 transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-lg bg-[#C83232] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-xs uppercase tracking-wider text-white/75">
                      WhatsApp Direct
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base font-bold text-white truncate">
                      Chat on WhatsApp ({PHONE_DISPLAY})
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded bg-white/10 group-hover:bg-[#C83232] transition-colors shrink-0">
                  Open
                </span>
              </a>

              {/* Responsive Google Maps Embed in Contact Section */}
              <div className="rounded-xl bg-white border border-[#102A43]/10 shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-[#102A43]/10 flex items-center justify-between gap-3">
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#102A43]">
                    Exact Site Location
                  </span>
                  <a
                    href={GOOGLE_BUSINESS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C83232] hover:text-[#102A43] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
                <div className="w-full h-56 sm:h-64 bg-[#F3F6F8]">
                  <iframe
                    title={`${COMPANY_INFO.name} Location Map — ${COMPANY_INFO.addressPlain}`}
                    src={GOOGLE_MAPS_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right WhatsApp Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 bg-white rounded-2xl border border-[#102A43]/10 shadow-lg p-6 sm:p-9"
          >
            <div className="border-b border-[#102A43]/10 pb-5 mb-6">
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#102A43]">
                Project Enquiry Form
              </h3>
              <p className="mt-1.5 text-sm text-[#102A43]/70">
                Complete the fields below to launch WhatsApp with your
                pre-filled project enquiry.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Full Name <span className="text-[#C83232]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full rounded-md border px-4 py-3 text-sm text-[#102A43] bg-[#F3F6F8]/50 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                      errors.fullName
                        ? "border-[#C83232] focus:ring-[#C83232]/25"
                        : "border-[#102A43]/20 focus:border-[#315B7D] focus:ring-[#315B7D]/25"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#C83232] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Phone Number <span className="text-[#C83232]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full rounded-md border px-4 py-3 text-sm text-[#102A43] bg-[#F3F6F8]/50 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                      errors.phone
                        ? "border-[#C83232] focus:ring-[#C83232]/25"
                        : "border-[#102A43]/20 focus:border-[#315B7D] focus:ring-[#315B7D]/25"
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#C83232] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Email Address <span className="text-[#C83232]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-md border px-4 py-3 text-sm text-[#102A43] bg-[#F3F6F8]/50 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                      errors.email
                        ? "border-[#C83232] focus:ring-[#C83232]/25"
                        : "border-[#102A43]/20 focus:border-[#315B7D] focus:ring-[#315B7D]/25"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#C83232] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-[#102A43] mb-1.5"
                  >
                    Service Required <span className="text-[#C83232]">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(e) => handleChange("service", e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    className={`w-full rounded-md border px-4 py-3 text-sm text-[#102A43] bg-[#F3F6F8]/50 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                      errors.service
                        ? "border-[#C83232] focus:ring-[#C83232]/25"
                        : "border-[#102A43]/20 focus:border-[#315B7D] focus:ring-[#315B7D]/25"
                    }`}
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="General Structural Steel Consultation">
                      General Structural Steel Consultation
                    </option>
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs text-[#C83232] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.service}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Project Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-[#102A43] mb-1.5"
                >
                  Project Description <span className="text-[#C83232]">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Share your structure type, site location, approximate dimensions, or fabrication & erection scope..."
                  aria-invalid={Boolean(errors.description)}
                  className={`w-full rounded-md border px-4 py-3 text-sm text-[#102A43] bg-[#F3F6F8]/50 focus:bg-white focus:outline-none focus:ring-2 transition-colors resize-y ${
                    errors.description
                      ? "border-[#C83232] focus:ring-[#C83232]/25"
                      : "border-[#102A43]/20 focus:border-[#315B7D] focus:ring-[#315B7D]/25"
                  }`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-[#C83232] flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.description}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#102A43]/65">
                  Submitting opens WhatsApp ({PHONE_DISPLAY}) with your enquiry
                  message pre-filled.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#C83232] hover:bg-[#A82525] text-white font-semibold text-sm sm:text-base px-7 py-3.5 shadow-md transition-colors duration-200 shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
