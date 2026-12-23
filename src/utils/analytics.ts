// Analytics utility for GA4 (G-YD3KZH10M6) with Google Consent Mode v2 support

const GA_MEASUREMENT_ID = "G-YD3KZH10M6";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    openDcgPrivacyChoices?: () => void;
  }
}

let lastPagePath = "";

export function initGA4() {
  if (typeof window === "undefined") return;

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];

  function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  }

  window.gtag = gtag;

  // Set default consent state before loading GTAG script
  const storedConsent = localStorage.getItem("dcg_consent_status");

  gtag("consent", "default", {
    analytics_storage: storedConsent === "granted" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID, {
    send_page_view: false, // We manually send page_view on route change
    anonymize_ip: true,
  });

  // Inject Google Tag Script if not already loaded
  if (!document.getElementById("ga4-script")) {
    const script = document.createElement("script");
    script.id = "ga4-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }
}

export function updateConsent(granted: boolean) {
  if (typeof window === "undefined") return;

  const status = granted ? "granted" : "denied";
  localStorage.setItem("dcg_consent_status", status);

  if (window.gtag) {
    window.gtag("consent", "update", {
      analytics_storage: status,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }

  if (granted && window.location) {
    trackPageView(window.location.pathname, document.title);
  }
}

export function getConsentStatus(): "granted" | "denied" | null {
  if (typeof window === "undefined") return null;
  const status = localStorage.getItem("dcg_consent_status");
  if (status === "granted" || status === "denied") return status;
  return null;
}

export function trackPageView(path: string, title?: string) {
  if (typeof window === "undefined" || !window.gtag) return;
  if (lastPagePath === path) return; // Prevent duplicate page views
  lastPagePath = path;

  window.gtag("event", "page_view", {
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
  });
}

export function trackServiceInterest(serviceName: string) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "service_interest", {
    service_name: serviceName,
  });
}

export function trackPricingInterest(planName: string) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "pricing_interest", {
    plan_name: planName,
  });
}

export function trackCtaClick(label: string, destination?: string) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "cta_click", {
    cta_label: label,
    destination: destination || "",
  });
}

export function trackPhoneClick(phoneNumber: string) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "phone_click", {
    phone_number: phoneNumber,
  });
}

let leadTrackedSession = false;

export function trackGenerateLead(source: string) {
  if (typeof window === "undefined" || !window.gtag) return;
  if (leadTrackedSession) return; // Prevent duplicate lead events in single session
  leadTrackedSession = true;

  window.gtag("event", "generate_lead", {
    lead_source: source,
    value: 1,
    currency: "USD",
  });
}
