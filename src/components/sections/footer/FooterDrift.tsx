type FooterDriftProps = {
  brand?: string;
  logoSrc?: string;
  note?: string;
  columns?: { title: string; links: { text: string; href: string }[] }[];
  copyright?: string;
  className?: string;
};

export default function FooterDrift({
  brand = "The Dean Consulting Group",
  logoSrc,
  note = "Strategic intelligence, marketing, administrative support, operations, and technology solutions for forward-thinking enterprises.",
  columns = [
    { title: "Capabilities", links: [{ text: "Strategic Consulting", href: "#services" }, { text: "Operations & Scale", href: "#services" }, { text: "Technology Solutions", href: "#services" }] },
    { title: "Company", links: [{ text: "Philosophy", href: "#about" }, { text: "Ecosystem", href: "#model" }, { text: "Advisory FAQ", href: "#faq" }] },
    { title: "Connect", links: [{ text: "Private Consultation", href: "#contact" }, { text: "LinkedIn", href: "#" }, { text: "Privacy Policy", href: "#" }] },
  ],
  copyright = "© 2026 The Dean Consulting Group. All rights reserved.",
  className,
}: FooterDriftProps) {
  return (
    <footer aria-label="Footer" className={`relative pb-[var(--gutter)] ${className ?? ""}`}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-2 gap-8 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:p-8">
        <div className="col-span-2 grid content-start gap-[1.125rem] lg:col-span-1">
          <a href="#home" className="flex items-center gap-2.5 text-[length:var(--text-body)] font-medium text-foreground">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[2rem] w-auto max-w-[14rem] object-contain" />
            ) : (
              <>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[20px] text-[#C5A46D]">
                  <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="1 3" opacity="0.6" />
                  <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="1" opacity="0.4" />
                  <polygon points="12,5 14,12 12,19 10,12" fill="currentColor" opacity="0.9" />
                  <polygon points="5,12 12,14 19,12 12,10" fill="currentColor" opacity="0.6" />
                  <circle cx="12" cy="12" r="1.8" fill="#F5F3EF" />
                </svg>
                <p className="whitespace-nowrap font-sans font-semibold tracking-wide">{brand}</p>
              </>
            )}
          </a>
          {note && <p className="max-w-[18.75rem] text-balance text-[length:var(--text-label)] uppercase leading-[1.35] tracking-[0.02em]">{note}</p>}
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="mb-[1.125rem] font-sans text-[length:var(--text-label)] font-normal uppercase leading-[1.35] tracking-[0.04em]">{col.title}</h3>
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
        {copyright && <p className="col-span-2 border-t border-border pt-6 font-mono text-[length:var(--text-label)] text-muted-foreground lg:col-span-4">{copyright}</p>}
      </div>
    </footer>
  );
}
