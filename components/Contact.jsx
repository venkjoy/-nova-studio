"use client";

import { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";

const initialValues = { name: "", email: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.message.trim().length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  return errors;
}

const inputClass =
  "mt-2 w-full rounded-xl border border-white/15 bg-ink-2 px-4 py-3 text-cream placeholder:text-mist/50 transition-colors focus:border-flame focus:outline-none";

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      if (!response.ok) throw new Error("Request failed");
      setValues(initialValues);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-28">
      <div className="mx-auto w-[min(100%-40px,1200px)]">
        <Reveal>
          <div className="grid gap-10 rounded-[2rem] bg-flame p-6 text-ink sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-14">
            <div className="flex flex-col">
              <h2 className="text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
                Tell us what you&apos;re building.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-8 text-ink/80">
                Share a few details about your project and we&apos;ll reply within two working days.
              </p>
              <a
                href="mailto:hello@nova.studio"
                className="mt-auto inline-flex w-fit items-center gap-3 pt-10 font-semibold underline decoration-2 underline-offset-8"
              >
                <Mail size={20} /> hello@nova.studio
              </a>
            </div>

            <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-ink p-6 text-cream sm:p-8">
              <div>
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input
                  id="name" name="name" type="text" autoComplete="name"
                  value={values.name} onChange={handleChange} placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputClass}
                />
                {errors.name && <p id="name-error" className="mt-2 text-sm text-flame">{errors.name}</p>}
              </div>

              <div className="mt-5">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input
                  id="email" name="email" type="email" autoComplete="email"
                  value={values.email} onChange={handleChange} placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputClass}
                />
                {errors.email && <p id="email-error" className="mt-2 text-sm text-flame">{errors.email}</p>}
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea
                  id="message" name="message" rows={5}
                  value={values.message} onChange={handleChange} placeholder="What are you looking to create?"
                  aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${inputClass} resize-y`}
                />
                {errors.message && <p id="message-error" className="mt-2 text-sm text-flame">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-flame px-6 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send message"} <Send size={17} />
              </button>

              <div aria-live="polite" className="mt-4 min-h-6 text-sm">
                {status === "sent" && (
                  <p className="flex items-center gap-2 text-mint">
                    <CheckCircle2 size={18} /> Message sent. We&apos;ll be in touch soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-flame">Something went wrong. Please try again or email hello@nova.studio.</p>
                )}
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
