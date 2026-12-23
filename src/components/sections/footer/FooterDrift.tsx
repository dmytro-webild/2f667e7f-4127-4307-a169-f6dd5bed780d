type FooterDriftProps = {
  brand?: string;
  logoSrc?: string;
  headline?: string;
  note?: string;
  columns?: { title: string; links: { text: string; href: string }[] }[];
  copyright?: string;
  className?: string;
};

export default function FooterDrift({
  brand = "The Dean Consulting Group",
  logoSrc,
  headline = "Let's Build What's Next Together.",
  note = "Strategy | Operations | Growth.",
  columns = [],
  copyright = "© 2026 The Dean Consulting Group. All rights reserved.",
  className,
}: FooterDriftProps) {
  return (
    <footer aria-label="Footer" className={`relative pb-[var(--gutter)] ${className ?? ""}`}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-2 gap-8 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:p-8">
        <div className="col-span-2 grid content-start gap-[1.125rem] lg:col-span-1">
          <a href="/" className="flex items-center gap-2.5 text-[length:var(--text-body)]">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[2rem] w-auto max-w-[14rem] object-contain" />
            ) : (
              <>
                <svg viewBox="0 0 18 18" aria-hidden="true" className="size-[18px]">
                  <g fill="currentColor">
                    <circle cx="9" cy="2.2" r="1.3" />
                    <circle cx="15.8" cy="9" r="1.3" />
                    <circle cx="9" cy="15.8" r="1.3" />
                    <circle cx="2.2" cy="9" r="1.3" />
                    <circle cx="9" cy="9" r="1.6" />
                  </g>
                </svg>
                <p className="font-medium text-[length:var(--text-body)]">{brand}</p>
              </>
            )}
          </a>
          {headline && (
            <h3 className="font-heading text-[length:var(--text-h3)] font-light leading-snug text-foreground">
              {headline}
            </h3>
          )}
          {note && <p className="max-w-[18.75rem] text-balance font-mono text-[length:var(--text-label)] uppercase leading-[1.35] tracking-[0.02em] text-accent">{note}</p>}
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="mb-[1.125rem] font-sans text-[length:var(--text-label)] font-normal uppercase leading-[1.35] tracking-[0.04em] text-foreground">{col.title}</h3>
            <ul className="grid gap-2.5 text-[length:var(--text-small)] text-muted-foreground">
              {col.links.map((link) => (
                <li key={link.text}>
                  <a href={link.href} className="transition-colors duration-300 hover:text-foreground">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {copyright && (
          <div className="col-span-2 border-t border-border pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[length:var(--text-label)] text-muted-foreground lg:col-span-4">
            <p>{copyright}</p>
            <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => window.openDcgPrivacyChoices?.()}
                className="hover:text-foreground underline transition-colors font-mono cursor-pointer"
              >
                Privacy choices
              </button>
              <span>·</span>
              <a href="/privacy" className="hover:text-foreground">Privacy Policy</a>
              <span>·</span>
              <a href="/terms" className="hover:text-foreground">Terms of Use</a>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
