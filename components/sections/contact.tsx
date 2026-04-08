"use client";

import { FormEvent, useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";

type ContactProps = {
  heading?: string;
  subtext?: string;
  phone?: string;
  email?: string;
  addressLines?: string[];
  linkedin?: string;
  serviceOptions?: string[];
};

type FormState = {
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  serviceInterestedIn: string;
  message: string;
};

const initialFormState: FormState = {
  fullName: "",
  emailAddress: "",
  phoneNumber: "",
  serviceInterestedIn: "",
  message: ""
};

function buildWhatsAppUrl(form: FormState) {
  const body = [
    "Hello Xpocareers,",
    `Full Name: ${form.fullName}`,
    `Email Address: ${form.emailAddress}`,
    `Phone Number: ${form.phoneNumber}`,
    `Service Interested In: ${form.serviceInterestedIn}`,
    `Message: ${form.message}`
  ].join("\n");

  return `https://wa.me/919952987878?text=${encodeURIComponent(body)}`;
}

function FieldShell({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-midnight">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-xs font-medium text-rose-500">{error}</span> : null}
    </label>
  );
}

export function ContactSection({
  heading,
  subtext,
  phone,
  email,
  addressLines,
  linkedin,
  serviceOptions
}: ContactProps) {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const dropdownOptions = useMemo(
    () => Array.from(new Set((serviceOptions ?? []).filter(Boolean))),
    [serviceOptions]
  );

  if (!phone && !email && !addressLines?.length && !linkedin) {
    return (
      <section id="contact" className="bg-slate-50 py-20">
        <div className="container-shell">
          <EmptyState title="Contact details missing" message="Seed the contact document in Sanity to enable this section." />
        </div>
      </section>
    );
  }

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.emailAddress.trim()) nextErrors.emailAddress = "Email address is required.";
    if (!form.phoneNumber.trim()) nextErrors.phoneNumber = "Phone number is required.";
    if (!form.serviceInterestedIn.trim()) nextErrors.serviceInterestedIn = "Please select a service.";
    if (!form.message.trim()) nextErrors.message = "Message is required.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    window.open(buildWhatsAppUrl(form), "_blank", "noopener,noreferrer");
  };

  const inputClassName =
    "w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-midnight outline-none transition duration-200 placeholder:text-slate-400 focus:border-sapphire focus:bg-white focus:ring-4 focus:ring-sapphire/10";

  return (
    <section id="contact" className="bg-slate-50 py-20">
      <div className="container-shell">
        <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#f8fbff] via-white to-[#eef4ff] p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="lg:pr-8">
              <span className="section-kicker">Contact</span>
              <h2 className="mt-6 text-4xl font-semibold tracking-tight text-midnight sm:text-5xl">
                {heading ?? "Get in touch"}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                {subtext ??
                  "Have questions about your career path? Reach out and we’ll guide you with clarity."}
              </p>

              <div className="mt-10 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sapphire">Phone</p>
                  <a href={`tel:${phone}`} className="mt-2 block text-lg font-medium text-midnight">
                    {phone}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sapphire">Email</p>
                  <a href={`mailto:${email}`} className="mt-2 block text-lg font-medium text-midnight">
                    {email}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sapphire">Address</p>
                  <div className="mt-2 space-y-1 text-base leading-8 text-slate-600">
                    {addressLines?.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sapphire">LinkedIn</p>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex text-lg font-medium text-midnight transition hover:text-sapphire"
                  >
                    {linkedin?.replace(/^https?:\/\//, "")}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:p-8">
              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <FieldShell label="Full Name" error={errors.fullName}>
                  <input
                    className={inputClassName}
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))}
                    placeholder="Enter your full name"
                  />
                </FieldShell>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FieldShell label="Email Address" error={errors.emailAddress}>
                    <input
                      className={inputClassName}
                      type="email"
                      name="emailAddress"
                      value={form.emailAddress}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, emailAddress: event.target.value }))
                      }
                      placeholder="Enter your email"
                    />
                  </FieldShell>

                  <FieldShell label="Phone Number" error={errors.phoneNumber}>
                    <input
                      className={inputClassName}
                      type="tel"
                      name="phoneNumber"
                      value={form.phoneNumber}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, phoneNumber: event.target.value }))
                      }
                      placeholder="Enter your phone number"
                    />
                  </FieldShell>
                </div>

                <FieldShell label="Service Interested In" error={errors.serviceInterestedIn}>
                  <select
                    className={inputClassName}
                    name="serviceInterestedIn"
                    value={form.serviceInterestedIn}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, serviceInterestedIn: event.target.value }))
                    }
                  >
                    <option value="">Select a service</option>
                    {dropdownOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </FieldShell>

                <FieldShell label="Message" error={errors.message}>
                  <textarea
                    className={`${inputClassName} min-h-32 resize-none`}
                    name="message"
                    value={form.message}
                    onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                    placeholder="Tell us how we can help"
                  />
                </FieldShell>

                <div className="grid gap-3 pt-2 sm:grid-cols-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-sapphire to-iris px-5 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(37,99,235,0.28)]"
                  >
                    Send Message
                  </button>

                  <a
                    href="https://wa.me/919952987878"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-5 py-4 text-sm font-semibold text-midnight transition duration-300 hover:border-sapphire hover:bg-white hover:text-sapphire"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
