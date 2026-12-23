import { useState, useEffect } from "react";
import { updateConsent, getConsentStatus } from "@/utils/analytics";

export default function ConsentBanner() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const status = getConsentStatus();
    if (status === null) {
      setIsOpen(true);
    }

    // Expose global window trigger for "Privacy choices" link in footer
    window.openDcgPrivacyChoices = () => {
      setIsOpen(true);
    };

    return () => {
      delete window.openDcgPrivacyChoices;
    };
  }, []);

  if (!isOpen) return null;

  const handleAccept = () => {
    updateConsent(true);
    setIsOpen(false);
  };

  const handleDecline = () => {
    updateConsent(false);
    setIsOpen(false);
  };

  return (
    <div
      role="region"
      aria-label="Privacy and Analytics Settings"
      className="fixed bottom-4 left-4 right-4 z-[9999] max-w-xl mx-auto border border-border/80 bg-background/95 p-5 backdrop-blur-lg shadow-2xl rounded-sm text-foreground transition-all duration-300"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="font-heading font-light text-[length:var(--text-h3)] text-foreground">
              Privacy Choices & Analytics Consent
            </h4>
            <p className="mt-1 font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
              We use Google Analytics (GA4) with Google Consent Mode to collect anonymous performance measurement metrics. Advertising personalization remains disabled. You can accept or decline non-essential analytics tracking.
            </p>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/50">
          <a
            href="/privacy"
            className="font-mono text-[11px] uppercase tracking-wider text-accent hover:underline"
          >
            Read Privacy Notice →
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDecline}
              className="px-4 py-2 font-mono text-[11px] uppercase tracking-wider border border-border text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
            >
              Decline Non-Essential
            </button>
            <button
              type="button"
              onClick={handleAccept}
              className="btn-primary px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-background"
            >
              Accept Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
