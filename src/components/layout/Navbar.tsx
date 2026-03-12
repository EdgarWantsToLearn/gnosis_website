"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

/* ------------------------------------------------------------------ */
/*  Constants                                                           */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Docs",     href: "/docs"       },
  { label: "Pricing",  href: "/pricing"    },
  { label: "About",    href: "/about"      },
] as const

/* ------------------------------------------------------------------ */
/*  Logo                                                                */
/* ------------------------------------------------------------------ */

function GnosisIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      {/* Three interlocking orbital ellipses — neural / atomic symbol */}
      <ellipse
        cx="14" cy="14" rx="12" ry="4.5"
        stroke="#60a5fa" strokeWidth="1.25" opacity="0.8"
      />
      <ellipse
        cx="14" cy="14" rx="12" ry="4.5"
        stroke="#60a5fa" strokeWidth="1.25" opacity="0.75"
        transform="rotate(60 14 14)"
      />
      <ellipse
        cx="14" cy="14" rx="12" ry="4.5"
        stroke="#818cf8" strokeWidth="1.25" opacity="0.65"
        transform="rotate(120 14 14)"
      />
      {/* Nucleus */}
      <circle cx="14" cy="14" r="2.75" fill="#60a5fa" />
    </svg>
  )
}

function GnosisLogo() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-electric-500 rounded-md"
      aria-label="Gnosis — home"
    >
      {/* Icon wrapper with soft glow */}
      <span className="relative flex shrink-0">
        <GnosisIcon />
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ boxShadow: "0 0 18px 4px rgba(96,165,250,0.35)" }}
        />
      </span>

      {/* Wordmark */}
      <span className="text-[1.15rem] font-semibold tracking-[0.06em] text-crisp transition-colors duration-200 group-hover:text-white">
        Gnosis
      </span>
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/*  Desktop nav link                                                    */
/* ------------------------------------------------------------------ */

function NavLink({
  href,
  active,
  children,
}: {
  href: string
  active: boolean
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className={[
        "relative text-sm font-medium tracking-wide transition-colors duration-200",
        "after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full",
        "after:origin-left after:scale-x-0 after:rounded-full after:bg-electric-400",
        "after:transition-transform after:duration-250 hover:after:scale-x-100",
        active
          ? "text-electric-400 after:scale-x-100"
          : "text-steel hover:text-crisp",
      ].join(" ")}
    >
      {children}
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/*  Hamburger button                                                    */
/* ------------------------------------------------------------------ */

function HamburgerButton({
  isOpen,
  onClick,
}: {
  isOpen: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isOpen}
      className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-lg transition-colors duration-200 hover:bg-space-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
    >
      {/* Top bar */}
      <motion.span
        className="block h-[1.5px] w-5 rounded-full bg-frost"
        animate={isOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Middle bar */}
      <motion.span
        className="block h-[1.5px] w-5 rounded-full bg-frost"
        animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.18, ease: "easeInOut" }}
      />
      {/* Bottom bar */}
      <motion.span
        className="block h-[1.5px] w-5 rounded-full bg-frost"
        animate={isOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      />
    </button>
  )
}

/* ------------------------------------------------------------------ */
/*  Navbar                                                              */
/* ------------------------------------------------------------------ */

export default function Navbar() {
  const [isOpen, setIsOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname                = usePathname()
  const navRef                  = useRef<HTMLElement>(null)

  /* Close mobile menu on route change */
  useEffect(() => { setIsOpen(false) }, [pathname])

  /* Scroll detection for border / bg intensity change */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  /* Close when clicking outside the nav */
  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [isOpen])

  /* Helpers */
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace("/#", "/"))

  return (
    <header
      ref={navRef}
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-space-border/80 shadow-[0_1px_30px_rgba(0,0,0,0.5)]"
          : "border-b border-transparent",
      ].join(" ")}
      style={{
        background: scrolled
          ? "rgba(8,8,18,0.90)"
          : "rgba(8,8,18,0.70)",
        backdropFilter: "blur(18px) saturate(180%)",
        WebkitBackdropFilter: "blur(18px) saturate(180%)",
      }}
    >
      {/* ── Thin electric accent line at very top ── */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.5) 40%, rgba(129,140,248,0.4) 60%, transparent 100%)",
        }}
      />

      {/* ── Inner content ── */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <GnosisLogo />

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <NavLink key={href} href={href} active={isActive(href)}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/login"
            className="text-sm font-medium text-steel transition-colors duration-200 hover:text-crisp"
          >
            Sign in
          </Link>
          <Link
            href="/get-started"
            className={[
              "group relative overflow-hidden rounded-full px-5 py-2 text-sm font-semibold text-white",
              "transition-all duration-300 hover:shadow-[0_0_24px_rgba(59,130,246,0.45)]",
            ].join(" ")}
            style={{ background: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)" }}
          >
            {/* Shimmer on hover */}
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-15deg] bg-white/10 transition-transform duration-500 group-hover:translate-x-full"
            />
            Get Started
          </Link>
        </div>

        {/* Mobile hamburger */}
        <div className="md:hidden">
          <HamburgerButton isOpen={isOpen} onClick={() => setIsOpen((v) => !v)} />
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-space-border/60 md:hidden"
            style={{
              background: "rgba(8,8,18,0.97)",
              backdropFilter: "blur(20px)",
            }}
          >
            <nav
              className="flex flex-col px-5 pb-6 pt-4"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ delay: i * 0.055, duration: 0.22, ease: "easeOut" }}
                >
                  <Link
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className={[
                      "flex items-center border-b py-4 text-base font-medium tracking-wide transition-colors duration-200",
                      isActive(href)
                        ? "border-electric-500/20 text-electric-400"
                        : "border-space-border/40 text-steel hover:text-crisp",
                    ].join(" ")}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.055 + 0.05, duration: 0.22 }}
                className="mt-5 flex flex-col gap-3"
              >
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex h-11 items-center justify-center rounded-full border border-space-border text-sm font-medium text-frost transition-colors hover:border-electric-500/40 hover:text-crisp"
                >
                  Sign in
                </Link>
                <Link
                  href="/get-started"
                  onClick={() => setIsOpen(false)}
                  className="flex h-11 items-center justify-center rounded-full text-sm font-semibold text-white transition-all hover:shadow-[0_0_24px_rgba(59,130,246,0.4)]"
                  style={{ background: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)" }}
                >
                  Get Started
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
