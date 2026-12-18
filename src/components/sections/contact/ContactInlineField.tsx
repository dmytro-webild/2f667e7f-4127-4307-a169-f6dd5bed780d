import { useState, type FormEvent } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

export default function ContactInlineField() {
  const [invalid, setInvalid] = useState(false);
  const form = useSiteForm();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    const ok = /.+@.+\..+/.test(email);
    setInvalid(!ok);
    if (ok) form.onSubmit(event);
    else event.preventDefault();
  };

  return (
    <section id="contact" data-drift="hero" aria-label="Schedule a Private Consultation" className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-10 kit-card border border-border bg-[color-mix(in_srgb,var(--card)_85%,transparent)] p-6 backdrop-blur-[14px] lg:p-12">
        <div className="flex flex-col gap-4 text-center items-center">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
            PRIVATE CONSULTATION
          </BlurReveal>
          <BlurReveal as="h2" words="Ready to Move Your Business Forward?" className="max-w-[20ch] text-balance text-[length:var(--text-display)] font-light text-foreground" />
          <BlurReveal as="p" delay={0.1} className="max-w-[32rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
            Tell us about your business goals and operational priorities. A DCG senior executive advisor will follow up within one business day.
          </BlurReveal>
        </div>

        <form onSubmit={submit} className="mx-auto flex w-full max-w-[42rem] flex-col gap-5 border border-border bg-background/80 p-6 lg:p-8">
          {form.honeypot}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-mono text-xs uppercase tracking-wider text-primary">Full Name *</label>
              <input
                id="name"
                name="name"
                required
                placeholder="e.g. Eleanor Vance"
                className="h-12 border border-border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-mono text-xs uppercase tracking-wider text-primary">Work Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="e.g. "
                className="h-12 border border-border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="font-mono text-xs uppercase tracking-wider text-primary">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder=""
                className="h-12 border border-border bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="service" className="font-mono text-xs uppercase tracking-wider text-primary">Service Area of Interest</label>
              <select
                id="service"
                name="service"
                className="h-12 border border-border bg-card px-4 text-sm text-foreground focus:border-primary focus:outline-none"
              >
                <option value="Executive Assistant Packages">Executive Assistant Packages</option>
                <option value="Strategic Business Consulting">Strategic Business Consulting</option>
                <option value="Operations & Systems">Operations & Systems</option>
                <option value="Project & Team Management">Project & Team Management</option>
                <option value="Marketing & Digital Solutions">Marketing & Digital Solutions</option>
                <option value="Technology & Automation Solutions">Technology & Automation Solutions</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="font-mono text-xs uppercase tracking-wider text-primary">Brief Description of Objectives</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell us about your organization and current priorities..."
              className="border border-border bg-card p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={form.sent || form.sending}
            className="btn-primary mt-2 min-h-[3.25rem] w-full text-base font-semibold cursor-pointer"
          >
            <span>{form.sending ? "Initializing Request..." : "Schedule Private Consultation"}</span>
          </button>

          {invalid && <p role="status" className="text-xs text-rose-400 text-center">Please provide a valid work email address.</p>}
          {form.sent && <p role="status" className="text-xs text-primary text-center">Thank you. Your consultation request has been submitted. A DCG senior advisor will follow up within one business day.</p>}
          {form.failed && <p role="status" className="text-xs text-rose-400 text-center">Submission failed. Forms start sending once the site is published. Please test on the published site.</p>}
        </form>
      </div>
    </section>
  );
}
