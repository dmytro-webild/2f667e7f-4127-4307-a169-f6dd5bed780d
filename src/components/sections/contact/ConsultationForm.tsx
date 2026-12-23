import { useState, useEffect, useRef, type FormEvent } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";
import { trackGenerateLead } from "@/utils/analytics";

const AREAS_OF_INTEREST = [
  "Executive Assistance",
  "Administrative Support",
  "Operations",
  "Project Management",
  "Consulting",
  "Marketing",
  "Advertising",
  "Social Media",
  "Creative Production",
  "Website Development",
  "App Development",
  "CRM",
  "AI",
  "Automation",
  "Real Estate Operations",
  "Custom Projects",
  "Full Scale",
  "Not Sure Yet",
];

const BUDGET_OPTIONS = [
  "Under $1,000",
  "$1,000–$2,500",
  "$2,500–$5,000",
  "$5,000–$10,000",
  "$10,000–$25,000",
  "$25,000–$50,000",
  "$50,000+",
  "Flexible",
  "Not Sure Yet",
];

const START_DATE_OPTIONS = [
  "Immediately",
  "Within 30 Days",
  "Within 60 Days",
  "Within 90 Days",
  "Within 3–6 Months",
  "Just Exploring",
];

const PLAN_OPTIONS = [
  { group: "FULL SCALE Partnership", options: ["FULL SCALE — Flagship Partnership"] },
  {
    group: "Dedicated Business Support",
    options: [
      "Dedicated Support: Foundation ($675+/month)",
      "Dedicated Support: Momentum ($1,350+/month)",
      "Dedicated Support: Scale ($2,700+/month)",
      "Dedicated Support: Strategic ($3,600+/month)",
      "Dedicated Support: Enterprise ($5,000+/month)",
    ],
  },
  {
    group: "Social Media Management",
    options: [
      "Social Media: Starter ($750+/month)",
      "Social Media: Growth ($1,250+/month)",
      "Social Media: Elite ($1,850+/month)",
      "Social Media Add-on: Travel & Day-Of Content ($450+)",
    ],
  },
  {
    group: "Systems & Automation",
    options: [
      "Systems & Automation: Foundation (Custom Pricing)",
      "Systems & Automation: Advanced (Custom Pricing)",
      "Systems & Automation: Enterprise (Custom Pricing)",
    ],
  },
  {
    group: "Marketing & Advertising",
    options: ["Marketing & Advertising (Custom Engagement)"],
  },
  {
    group: "Custom Projects",
    options: [
      "Custom Project: Business Process Audit",
      "Custom Project: Launch Support",
      "Custom Project: Team Buildout",
      "Custom Project: Rebrand & Repositioning",
      "Custom Project: Event & Conference Management",
      "Custom Project: Special Initiatives",
      "Custom Projects Consultation",
    ],
  },
];

type ConsultationFormProps = {
  initialPlan?: string;
  title?: string;
  description?: string;
  showHighLevelEmbed?: boolean;
};

const findMatchingPlan = (query: string): string => {
  if (!query) return "";
  const allOptions = PLAN_OPTIONS.flatMap((g) => g.options);
  const exact = allOptions.find((o) => o.toLowerCase() === query.toLowerCase());
  if (exact) return exact;
  const partial = allOptions.find(
    (o) => o.toLowerCase().includes(query.toLowerCase()) || query.toLowerCase().includes(o.toLowerCase())
  );
  return partial || query;
};

export default function ConsultationForm({
  initialPlan = "",
  title = "Let's Talk About Your Business.",
  description = "Tell us a little about your business and what you're looking to accomplish. We'll review your inquiry and follow up within one business day.",
  showHighLevelEmbed = true,
}: ConsultationFormProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>(
    initialPlan ? findMatchingPlan(initialPlan) : "FULL SCALE — Flagship Partnership"
  );
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [isAreasOpen, setIsAreasOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"custom" | "highlevel">("custom");
  const [smsConsentAccount, setSmsConsentAccount] = useState<boolean>(false);
  const [smsConsentPromo, setSmsConsentPromo] = useState<boolean>(false);

  const areasDropdownRef = useRef<HTMLDivElement>(null);

  // Form submission callback triggers generate_lead only after confirmed success
  const form = useSiteForm(() => {
    trackGenerateLead("interactive_custom_form");
  });

  useEffect(() => {
    if (initialPlan) {
      setSelectedPlan(findMatchingPlan(initialPlan));
    }
  }, [initialPlan]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const planParam = params.get("plan");
      if (planParam) {
        setSelectedPlan(findMatchingPlan(planParam));
      }
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (areasDropdownRef.current && !areasDropdownRef.current.contains(e.target as Node)) {
        setIsAreasOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Listen for HighLevel iframe form submission success message
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (
          data &&
          (data.type === "form-submitted" ||
            data.type === "HL_FORM_SUBMITTED" ||
            data.event === "form_submit" ||
            data.form_submit === true ||
            data.formId === "BHlpQwrvtlnuMkmt95sj")
        ) {
          trackGenerateLead("highlevel_crm_iframe");
        }
      } catch {
        // Safe catch for non-JSON string messages
        if (typeof event.data === "string" && (event.data.includes("form-submitted") || event.data.includes("HL_FORM_SUBMITTED"))) {
          trackGenerateLead("highlevel_crm_iframe");
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  useEffect(() => {
    const existingScript = document.querySelector('script[src="https://link.msgsndr.com/js/form_embed.js"]');
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://link.msgsndr.com/js/form_embed.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    form.onSubmit(e);
  };

  return (
    <div className="w-full max-w-[46rem] mx-auto kit-card p-6 sm:p-8 lg:p-12 relative isolate">
      {showHighLevelEmbed && (
        <div className="flex justify-center mb-6">
          <div className="inline-flex border border-border p-1 bg-[color-mix(in_srgb,var(--background)_80%,transparent)]">
            <button
              type="button"
              onClick={() => setActiveTab("custom")}
              className={`px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                activeTab === "custom"
                  ? "bg-accent text-background font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Interactive Inquiry Form
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("highlevel")}
              className={`px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                activeTab === "highlevel"
                  ? "bg-accent text-background font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Live HighLevel CRM Form
            </button>
          </div>
        </div>
      )}

      <div className="text-center mb-8">
        <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
          CONSULTATION & INQUIRY
        </BlurReveal>
        <BlurReveal as="h2" delay={0.05} className="mt-2 text-[length:var(--text-h2)] font-heading font-light text-foreground">
          {title}
        </BlurReveal>
        <BlurReveal as="p" delay={0.15} className="mt-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed max-w-[36rem] mx-auto">
          {description}
        </BlurReveal>
      </div>

      {showHighLevelEmbed && activeTab === "highlevel" ? (
        <div className="w-full min-h-[750px] bg-background/50 border border-border/60 rounded-sm overflow-hidden p-2">
          <iframe
            src="https://api.leadconnectorhq.com/widget/form/BHlpQwrvtlnuMkmt95sj"
            style={{ width: "100%", height: "800px", border: "none" }}
            id="inline-BHlpQwrvtlnuMkmt95sj"
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivate"
            data-activation-value=""
            data-deactivate-type="neverDeactivate"
            data-deactivate-value=""
            data-form-name="Form 1"
            data-height="800"
            data-layout-iframe-id="inline-BHlpQwrvtlnuMkmt95sj"
            data-form-id="BHlpQwrvtlnuMkmt95sj"
            title="The Dean Consulting Group Live Inquiry Form"
          />
        </div>
      ) : (
        <BlurReveal as="form" delay={0.2} onSubmit={handleFormSubmit} className="space-y-5">
          {form.honeypot}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] text-muted-foreground uppercase mb-1.5">
                Full Name <span className="text-accent">*</span>
              </label>
              <input
                name="name"
                required
                placeholder="Full name"
                autoComplete="name"
                className="w-full h-11 border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] px-4 font-sans text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-muted-foreground uppercase mb-1.5">
                Email Address <span className="text-accent">*</span>
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder=""
                autoComplete="email"
                className="w-full h-11 border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] px-4 font-sans text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] text-muted-foreground uppercase mb-1.5">
                Phone Number
              </label>
              <input
                name="phone"
                type="tel"
                placeholder=""
                autoComplete="tel"
                className="w-full h-11 border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] px-4 font-sans text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-muted-foreground uppercase mb-1.5">
                Company / Organization
              </label>
              <input
                name="company"
                placeholder="Company or organization name"
                className="w-full h-11 border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] px-4 font-sans text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] text-muted-foreground uppercase mb-1.5">
              Website
            </label>
            <input
              name="website"
              type="url"
              placeholder="https://yourcompany.com"
              className="w-full h-11 border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] px-4 font-sans text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
            />
          </div>

          <div ref={areasDropdownRef} className="relative">
            <label className="block font-mono text-[11px] text-muted-foreground uppercase mb-1.5">
              Areas of Interest <span className="text-muted-foreground text-[10px]">(Select all that apply)</span>
            </label>

            <div
              onClick={() => setIsAreasOpen((prev) => !prev)}
              className="w-full min-h-[2.75rem] border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-2.5 flex flex-wrap items-center justify-between gap-2 cursor-pointer focus-within:border-accent"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                {selectedAreas.length === 0 ? (
                  <span className="text-muted-foreground text-[length:var(--text-body)] px-1">
                    Select areas of interest...
                  </span>
                ) : (
                  selectedAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/40 text-accent font-mono text-[11px] px-2.5 py-0.5 rounded-none"
                    >
                      {area}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleArea(area);
                        }}
                        className="hover:text-foreground font-bold"
                      >
                        ×
                      </button>
                    </span>
                  ))
                )}
              </div>
              <span className="text-muted-foreground font-mono text-xs px-1">
                {isAreasOpen ? "▲" : "▼"}
              </span>
            </div>

            <input name="areas_of_interest" type="hidden" value={selectedAreas.join(", ")} />

            {isAreasOpen && (
              <div className="absolute z-30 top-full left-0 right-0 mt-1 max-h-60 overflow-y-auto border border-border bg-background shadow-xl p-3 grid grid-cols-1 sm:grid-cols-2 gap-2 backdrop-blur-md">
                {AREAS_OF_INTEREST.map((area) => {
                  const isChecked = selectedAreas.includes(area);
                  return (
                    <label
                      key={area}
                      className={`flex items-center gap-2 p-2 cursor-pointer font-sans text-xs border transition-colors ${
                        isChecked
                          ? "border-accent/60 bg-accent/10 text-foreground"
                          : "border-border/60 hover:bg-foreground/5 text-muted-foreground"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleArea(area)}
                        className="accent-accent"
                      />
                      <span>{area}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <label className="block font-mono text-[11px] text-accent font-medium uppercase mb-1.5">
              Selected Plan / Service
            </label>
            <select
              name="selected_plan"
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
              className="w-full h-11 border border-accent/70 bg-[color-mix(in_srgb,var(--card)_95%,transparent)] px-4 font-sans text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-accent"
            >
              {PLAN_OPTIONS.map((grp) => (
                <optgroup key={grp.group} label={grp.group}>
                  {grp.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] text-muted-foreground uppercase mb-1.5">
                Monthly Budget
              </label>
              <select
                name="monthly_budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full h-11 border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] px-4 font-sans text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-accent"
              >
                <option value="">Select a budget range...</option>
                {BUDGET_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-mono text-[11px] text-muted-foreground uppercase mb-1.5">
                Desired Start Date
              </label>
              <select
                name="desired_start_date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full h-11 border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] px-4 font-sans text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-accent"
              >
                <option value="">Select timeframe...</option>
                {START_DATE_OPTIONS.map((sd) => (
                  <option key={sd} value={sd}>
                    {sd}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] text-muted-foreground uppercase mb-1.5">
              Tell Us About Your Business <span className="text-accent">*</span>
            </label>
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Tell us about your business goals, current operational bottlenecks, priorities, or specific projects..."
              className="w-full border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-4 font-sans text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none resize-none"
            />
          </div>

          <div className="space-y-3 pt-2 border-t border-border/60">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="sms_consent_account"
                checked={smsConsentAccount}
                onChange={(e) => setSmsConsentAccount(e.target.checked)}
                className="mt-1 accent-accent"
              />
              <span className="font-sans text-[11px] text-muted-foreground leading-relaxed">
                I agree to receive transactional and account-related SMS notifications from The Dean Consulting Group at the phone number provided above. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe or HELP for assistance.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="sms_consent_promo"
                checked={smsConsentPromo}
                onChange={(e) => setSmsConsentPromo(e.target.checked)}
                className="mt-1 accent-accent"
              />
              <span className="font-sans text-[11px] text-muted-foreground leading-relaxed">
                I agree to receive promotional and marketing SMS communications from The Dean Consulting Group. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to opt out.
              </span>
            </label>

            <p className="font-sans text-[11px] text-muted-foreground leading-normal pt-1">
              By submitting this form, you agree to our{" "}
              <a href="/privacy" className="underline text-foreground hover:text-accent">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="/terms" className="underline text-foreground hover:text-accent">
                Terms of Service
              </a>
              . All inquiries are securely processed through our integrated CRM workflows.
            </p>
          </div>

          <button
            type="submit"
            disabled={form.sent || form.sending}
            className="btn-primary w-full h-12 text-[length:var(--text-body)] mt-4 tracking-wide font-medium"
          >
            {form.sending ? "Submitting Inquiry..." : "Let's Build What's Next Together."}
          </button>

          <p role="status" className="min-h-6 text-center font-mono text-[length:var(--text-small)] text-accent font-medium">
            {form.sent
              ? "Thank you. Your consultation request has been submitted — our team will write back within 24 hours."
              : form.failed
              ? "Submission failed, please check your information and try again."
              : ""}
          </p>
        </BlurReveal>
      )}

      {showHighLevelEmbed && activeTab === "custom" && (
        <div className="mt-12 pt-8 border-t border-border/60">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground text-center mb-4">
            Live HighLevel CRM Integration Widget
          </p>
          <div className="w-full bg-background/40 border border-border/40 p-2 overflow-hidden">
            <iframe
              src="https://api.leadconnectorhq.com/widget/form/BHlpQwrvtlnuMkmt95sj"
              style={{ width: "100%", height: "700px", border: "none" }}
              id="inline-BHlpQwrvtlnuMkmt95sj-footer"
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivate"
              data-activation-value=""
              data-deactivate-type="neverDeactivate"
              data-deactivate-value=""
              data-form-name="Form 1"
              data-height="700"
              data-layout-iframe-id="inline-BHlpQwrvtlnuMkmt95sj-footer"
              data-form-id="BHlpQwrvtlnuMkmt95sj"
              title="DCG HighLevel Live Form Embed"
            />
          </div>
        </div>
      )}
    </div>
  );
}
