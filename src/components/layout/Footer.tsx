import Link from "next/link"

/* ------------------------------------------------------------------ */
/*  Data                                                                */
/* ------------------------------------------------------------------ */

const FOOTER_LINKS = {
  Product: [
    { label: "Features",  href: "/#features" },
    { label: "Pricing",   href: "/pricing"   },
    { label: "Docs",      href: "/docs"       },
    { label: "Changelog", href: "/changelog"  },
  ],
  Company: [
    { label: "About",    href: "/about"   },
    { label: "Blog",     href: "/blog"    },
    { label: "Careers",  href: "/careers" },
    { label: "Contact",  href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use",   href: "/terms"   },
    { label: "Cookies",        href: "/cookies" },
  ],
} as const

/* ------------------------------------------------------------------ */
/*  Social icons                                                        */
/* ------------------------------------------------------------------ */

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://twitter.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
] as const

/* ------------------------------------------------------------------ */
/*  Sub-components                                                      */
/* ------------------------------------------------------------------ */

function FooterLogo() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-electric-500 rounded-md w-fit"
      aria-label="Gnosis — home"
    >
      {/* Inline atom icon — same as Navbar */}
      <span className="relative flex shrink-0">
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <ellipse cx="14" cy="14" rx="12" ry="4.5"
            stroke="#60a5fa" strokeWidth="1.25" opacity="0.7" />
          <ellipse cx="14" cy="14" rx="12" ry="4.5"
            stroke="#60a5fa" strokeWidth="1.25" opacity="0.65"
            transform="rotate(60 14 14)" />
          <ellipse cx="14" cy="14" rx="12" ry="4.5"
            stroke="#818cf8" strokeWidth="1.25" opacity="0.55"
            transform="rotate(120 14 14)" />
          <circle cx="14" cy="14" r="2.5" fill="#60a5fa" />
        </svg>
      </span>
      <span className="text-base font-semibold tracking-[0.06em] text-crisp transition-colors group-hover:text-white">
        Gnosis
      </span>
    </Link>
  )
}

function SocialLink({
  label,
  href,
  icon,
}: {
  label: string
  href: string
  icon: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={[
        "flex h-9 w-9 items-center justify-center rounded-lg text-steel",
        "border border-space-border/60 transition-all duration-200",
        "hover:border-electric-500/40 hover:text-electric-400",
        "hover:shadow-[0_0_12px_rgba(59,130,246,0.2)]",
      ].join(" ")}
    >
      {icon}
    </a>
  )
}

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative mt-auto border-t border-space-border/50"
      style={{ background: "rgba(4,4,11,0.98)" }}
      aria-label="Site footer"
    >
      {/* Top electric accent line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.35) 30%, rgba(129,140,248,0.3) 70%, transparent 100%)",
        }}
      />

      {/* ── Main grid ── */}
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:gap-16">

          {/* Brand column */}
          <div className="col-span-2 flex flex-col gap-5 md:col-span-1">
            <FooterLogo />
            <p className="max-w-xs text-sm leading-relaxed text-steel">
              Illuminate your knowledge. Gnosis is an intelligent assistant
              built to help you think deeper, learn faster, and create
              with confidence.
            </p>
            {/* Social icons */}
            <div className="flex gap-2.5">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <SocialLink key={label} label={label} href={href} icon={icon} />
              ))}
            </div>
          </div>

          {/* Link columns */}
          {(Object.entries(FOOTER_LINKS) as [string, readonly { label: string; href: string }[]][]).map(
            ([heading, links]) => (
              <div key={heading} className="flex flex-col gap-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-steel">
                  {heading}
                </h3>
                <ul className="flex flex-col gap-3" role="list">
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-sm text-slate-400 transition-colors duration-200 hover:text-crisp"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
        </div>

        {/* ── Divider ── */}
        <div className="mt-12 border-t border-space-border/40" />

        {/* ── Bottom bar ── */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p>© {year} Gnosis. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-steel">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-steel">
              Terms of Use
            </Link>
            <Link href="/cookies" className="transition-colors hover:text-steel">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
