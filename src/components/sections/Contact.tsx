"use client";

import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { profile } from "@/data/resume";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";

type FormState = { name: string; email: string; company: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;

// Web3Forms access key (safe to be public: it can only send mail to my own inbox).
// Get one free at https://web3forms.com by entering the email that should receive messages.
const WEB3FORMS_ACCESS_KEY = "6db16d34-aabc-4118-87fe-1d1d5200d218";

const initial: FormState = { name: "", email: "", company: "", message: "" };

function validate(v: FormState): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Please write a short message (at least 10 characters).";
  return e;
}

export function Contact() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [honey, setHoney] = useState(false);
  const [copied, setCopied] = useState(false);

  // Hide the "sent" confirmation after 5 seconds.
  useEffect(() => {
    if (status !== "sent") return;
    const t = window.setTimeout(() => setStatus("idle"), 5000);
    return () => window.clearTimeout(t);
  }, [status]);

  const update = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    const subject = `Portfolio contact from ${values.name.trim()}${values.company.trim() ? ` — ${values.company.trim()}` : ""}`;
    setStatus("sending");
    try {
      // Sends straight to my inbox via Web3Forms (no backend or mail app needed).
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: "Portfolio contact form",
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim() || "—",
          message: values.message.trim(),
          botcheck: honey,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || data.success !== true) throw new Error("send failed");
      setValues(initial);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  };

  const field =
    "w-full rounded-xl border bg-surface-2 px-4 py-3 text-sm text-fg placeholder:text-subtle transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something great together."
      description="I'm available to join immediately and open to Senior Flutter, Senior Mobile and iOS engineering roles. The fastest way to reach me is by email or phone."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="space-y-4">
          <div className="card p-6">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-wider text-subtle">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 block break-all font-medium text-fg transition-colors hover:text-accent"
                >
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>

          <a href={`tel:${profile.phoneHref}`} className="card group flex items-start gap-4 p-6 transition-colors hover:border-accent/40">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-wider text-subtle">Phone</span>
              <span className="mt-1 block font-medium text-fg transition-colors group-hover:text-accent">{profile.phone}</span>
            </span>
          </a>

          <div className="card flex items-start gap-4 p-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-wider text-subtle">Location</p>
              <p className="mt-1 font-medium text-fg">{profile.location}</p>
              <p className="mt-1 text-sm text-accent">{profile.availability}</p>
            </div>
          </div>

          <SocialLinks className="pt-2" />
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8" aria-describedby="contact-form-note">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-fg">
                  Name <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={update("name")}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={`${field} ${errors.name ? "border-red-400/70" : "border-line"}`}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-fg">
                  Email <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={update("email")}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={`${field} ${errors.email ? "border-red-400/70" : "border-line"}`}
                  placeholder="you@company.com"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-company" className="mb-2 block text-sm font-medium text-fg">
                Company <span className="font-normal text-subtle">(optional)</span>
              </label>
              <input
                id="contact-company"
                name="company"
                autoComplete="organization"
                value={values.company}
                onChange={update("company")}
                className={`${field} border-line`}
                placeholder="Company or recruiter agency"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-fg">
                Message <span className="text-accent" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={update("message")}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={`${field} resize-y ${errors.message ? "border-red-400/70" : "border-line"}`}
                placeholder="Tell me about the role or project…"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Honeypot: hidden from people, bots fill it in and Web3Forms drops the message. */}
            <input
              type="checkbox"
              name="botcheck"
              checked={honey}
              onChange={(e) => setHoney(e.target.checked)}
              tabIndex={-1}
              aria-hidden="true"
              className="hidden"
            />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id="contact-form-note" className="text-xs leading-relaxed text-subtle sm:max-w-[60%]">
                Your message is sent straight to my inbox. I usually reply within a day.
              </p>
              <Button type="submit" className="shrink-0" disabled={status === "sending"}>
                <Send className="h-4 w-4" aria-hidden="true" /> {status === "sending" ? "Sending…" : "Send message"}
              </Button>
            </div>

            <div aria-live="polite">
              {status === "sent" && (
                <p className="rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-sm text-fg">
                  Thanks! Your message has been sent. I&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-fg">
                  Sorry, the message couldn&apos;t be sent. Please try again, or email me directly at{" "}
                  <a href={`mailto:${profile.email}`} className="font-medium text-accent underline-offset-2 hover:underline">
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
