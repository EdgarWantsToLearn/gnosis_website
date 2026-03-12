"use client"

import Link from "next/link"
import { motion, type Variants } from "framer-motion"

/* ------------------------------------------------------------------ */
/*  Particle data — static array avoids hydration mismatch             */
/* ------------------------------------------------------------------ */

const PARTICLES = [
  { id: 0,  left: "6%",  top: "14%", size: 2,   dur: 7.0,  del: 0.0,  opacity: 0.40, v: "a" },
  { id: 1,  left: "91%", top: "9%",  size: 1.5, dur: 9.5,  del: 1.3,  opacity: 0.30, v: "b" },
  { id: 2,  left: "17%", top: "76%", size: 1,   dur: 8.0,  del: 2.1,  opacity: 0.35, v: "c" },
  { id: 3,  left: "82%", top: "64%", size: 2,   dur: 6.5,  del: 0.7,  opacity: 0.45, v: "a" },
  { id: 4,  left: "31%", top: "19%", size: 1,   dur: 11.0, del: 3.0,  opacity: 0.25, v: "b" },
  { id: 5,  left: "64%", top: "84%", size: 1.5, dur: 8.5,  del: 1.8,  opacity: 0.30, v: "c" },
  { id: 6,  left: "49%", top: "6%",  size: 1,   dur: 10.0, del: 2.5,  opacity: 0.20, v: "a" },
  { id: 7,  left: "11%", top: "44%", size: 2.5, dur: 7.5,  del: 0.4,  opacity: 0.35, v: "b" },
  { id: 8,  left: "87%", top: "37%", size: 1,   dur: 9.0,  del: 1.6,  opacity: 0.28, v: "c" },
  { id: 9,  left: "41%", top: "91%", size: 1.5, dur: 6.0,  del: 2.8,  opacity: 0.40, v: "a" },
  { id: 10, left: "75%", top: "21%", size: 1,   dur: 12.0, del: 0.9,  opacity: 0.22, v: "b" },
  { id: 11, left: "24%", top: "57%", size: 2,   dur: 8.2,  del: 3.4,  opacity: 0.38, v: "c" },
  { id: 12, left: "59%", top: "47%", size: 1,   dur: 7.8,  del: 1.1,  opacity: 0.18, v: "a" },
  { id: 13, left: "5%",  top: "87%", size: 1.5, dur: 10.5, del: 2.3,  opacity: 0.32, v: "b" },
  { id: 14, left: "94%", top: "51%", size: 1,   dur: 9.2,  del: 0.6,  opacity: 0.26, v: "c" },
  { id: 15, left: "37%", top: "34%", size: 2,   dur: 6.8,  del: 3.1,  opacity: 0.42, v: "a" },
  { id: 16, left: "71%", top: "71%", size: 1,   dur: 11.5, del: 1.9,  opacity: 0.28, v: "b" },
  { id: 17, left: "54%", top: "15%", size: 1.5, dur: 8.8,  del: 0.3,  opacity: 0.35, v: "c" },
  { id: 18, left: "27%", top: "94%", size: 1,   dur: 7.2,  del: 2.6,  opacity: 0.30, v: "a" },
  { id: 19, left: "84%", top: "81%", size: 2,   dur: 9.8,  del: 1.5,  opacity: 0.40, v: "b" },
  { id: 20, left: "45%", top: "72%", size: 1,   dur: 10.2, del: 0.8,  opacity: 0.22, v: "c" },
  { id: 21, left: "3%",  top: "30%", size: 1.5, dur: 7.6,  del: 3.7,  opacity: 0.33, v: "a" },
  { id: 22, left: "68%", top: "95%", size: 1,   dur: 8.4,  del: 2.0,  opacity: 0.28, v: "b" },
  { id: 23, left: "20%", top: "5%",  size: 2,   dur: 6.3,  del: 1.0,  opacity: 0.38, v: "c" },
] as const

/* ------------------------------------------------------------------ */
/*  Motion variants — staggered content entrance                       */
/* ------------------------------------------------------------------ */

const CONTAINER_VARIANTS: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 22 },
  show:   {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
}

/* ------------------------------------------------------------------ */
/*  Background — orb + orbital arcs + particles                        */
/* ------------------------------------------------------------------ */

function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">

      {/* ── Dot-grid ── */}
      <div className="hero-grid absolute inset-0 opacity-60" />

      {/* ── Ambient color blobs (top-left blue, bottom-right violet) ── */}
      <div
        className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute -bottom-20 -right-20 h-[500px] w-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(109,40,217,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* ── Main orb ── */}
      <div className="absolute left-1/2 top-1/2">

        {/* Aura layer — vast, barely-there */}
        <div
          style={{
            position: "absolute",
            width: "740px",
            height: "740px",
            marginLeft: "-370px",
            marginTop: "-370px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(59,130,246,0.07) 0%, rgba(99,102,241,0.04) 40%, transparent 70%)",
            filter: "blur(80px)",
            animation: "orb-breathe-slow 14s ease-in-out infinite",
          }}
        />

        {/* Outer glow */}
        <div
          style={{
            position: "absolute",
            width: "520px",
            height: "520px",
            marginLeft: "-260px",
            marginTop: "-260px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(59,130,246,0.14) 0%, rgba(99,102,241,0.08) 45%, transparent 70%)",
            filter: "blur(60px)",
            animation: "orb-breathe-slow 9s ease-in-out infinite 1.5s",
          }}
        />

        {/* Mid glow */}
        <div
          style={{
            position: "absolute",
            width: "340px",
            height: "340px",
            marginLeft: "-170px",
            marginTop: "-170px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(59,130,246,0.28) 0%, rgba(99,102,241,0.16) 40%, transparent 68%)",
            filter: "blur(40px)",
            animation: "orb-breathe 6s ease-in-out infinite",
          }}
        />

        {/* Inner bright ring */}
        <div
          style={{
            position: "absolute",
            width: "180px",
            height: "180px",
            marginLeft: "-90px",
            marginTop: "-90px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(191,219,254,0.55) 0%, rgba(96,165,250,0.45) 30%, rgba(59,130,246,0.25) 60%, transparent 80%)",
            filter: "blur(18px)",
            animation: "orb-breathe-fast 4s ease-in-out infinite 0.5s",
          }}
        />

        {/* Core nucleus */}
        <div
          style={{
            position: "absolute",
            width: "60px",
            height: "60px",
            marginLeft: "-30px",
            marginTop: "-30px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(240,249,255,0.95) 0%, rgba(147,197,253,0.8) 40%, rgba(96,165,250,0.5) 70%, transparent 100%)",
            filter: "blur(4px)",
            animation: "orb-breathe-fast 2.8s ease-in-out infinite",
          }}
        />
      </div>

      {/* ── Orbital arc rings (comet-tail conic gradient) ── */}
      {/* Ring 1 — clockwise, blue */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "340px",
          height: "120px",
          marginLeft: "-170px",
          marginTop: "-60px",
          borderRadius: "50%",
          background: "conic-gradient(from 200deg, transparent 55%, rgba(59,130,246,0.18) 78%, rgba(147,197,253,0.3) 88%, transparent 100%)",
          animation: "orbit-cw 22s linear infinite",
        }}
      />

      {/* Ring 2 — counter-clockwise, violet */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "460px",
          height: "160px",
          marginLeft: "-230px",
          marginTop: "-80px",
          borderRadius: "50%",
          background: "conic-gradient(from 60deg, transparent 55%, rgba(99,102,241,0.14) 75%, rgba(165,180,252,0.22) 87%, transparent 100%)",
          animation: "orbit-ccw 34s linear infinite",
        }}
      />

      {/* Ring 3 — clockwise, tilted (via scaleX) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: "260px",
          height: "260px",
          marginLeft: "-130px",
          marginTop: "-130px",
          borderRadius: "50%",
          background: "conic-gradient(from 320deg, transparent 60%, rgba(59,130,246,0.10) 80%, rgba(147,197,253,0.18) 90%, transparent 100%)",
          transform: "scaleX(0.4)",
          animation: "orbit-cw 18s linear infinite",
        }}
      />

      {/* ── Particles ── */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: "50%",
            background: p.id % 3 === 0
              ? "rgba(96,165,250,1)"
              : p.id % 3 === 1
              ? "rgba(165,180,252,1)"
              : "rgba(147,197,253,1)",
            boxShadow: `0 0 ${p.size * 3}px ${p.size * 1.5}px ${
              p.id % 3 === 0
                ? "rgba(96,165,250,0.45)"
                : p.id % 3 === 1
                ? "rgba(165,180,252,0.40)"
                : "rgba(147,197,253,0.38)"
            }`,
            ["--p-opacity" as string]: p.opacity,
            animation: `float-${p.v} ${p.dur}s ease-in-out infinite ${p.del}s`,
          }}
        />
      ))}

      {/* ── Bottom vignette fade ── */}
      <div
        className="absolute inset-x-0 bottom-0 h-48"
        style={{ background: "linear-gradient(to top, #080812 0%, transparent 100%)" }}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  CTA primary button                                                  */
/* ------------------------------------------------------------------ */

function PrimaryButton() {
  return (
    <motion.div whileHover={{ scale: 1.035 }} whileTap={{ scale: 0.965 }}>
      <Link
        href="/get-started"
        className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-8 py-3.5 text-[0.9375rem] font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-2 focus-visible:ring-offset-space-cosmos"
        style={{
          background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 40%, #4f46e5 100%)",
          boxShadow:
            "0 0 0 1px rgba(59,130,246,0.25), 0 4px 24px rgba(37,99,235,0.35), 0 1px 2px rgba(0,0,0,0.4)",
        }}
      >
        {/* Shimmer sweep */}
        <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-white/12 transition-transform duration-600 group-hover:translate-x-full" />

        Access Gnosis

        {/* Arrow */}
        <svg
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 8h10M9 4l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  CTA secondary button                                                */
/* ------------------------------------------------------------------ */

function SecondaryButton() {
  return (
    <motion.div whileHover={{ scale: 1.025 }} whileTap={{ scale: 0.975 }}>
      <Link
        href="#demo"
        className="group inline-flex items-center gap-2.5 rounded-full border border-space-border px-8 py-3.5 text-[0.9375rem] font-medium text-frost outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-electric-400 hover:border-electric-500/50 hover:text-crisp"
        style={{ background: "rgba(24,24,42,0.5)" }}
      >
        {/* Play icon */}
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:shadow-[0_0_12px_rgba(59,130,246,0.5)]"
          style={{ background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.25)" }}
        >
          <svg viewBox="0 0 10 12" fill="currentColor" className="h-2.5 w-2.5 translate-x-[1px] text-electric-400" aria-hidden="true">
            <path d="M0 0l10 6-10 6V0z" />
          </svg>
        </span>
        See it in action
      </Link>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Stats row                                                           */
/* ------------------------------------------------------------------ */

const STATS = [
  { value: "10k+",   label: "researchers" },
  { value: "★ 4.9",  label: "average rating" },
  { value: "99.9%",  label: "uptime SLA" },
] as const

function StatsRow() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
      {STATS.map(({ value, label }, i) => (
        <span key={label} className="flex items-center gap-2 text-sm text-steel">
          {i > 0 && <span className="hidden h-3.5 w-px bg-space-border sm:block" />}
          <span className="font-semibold text-crisp">{value}</span>
          <span>{label}</span>
        </span>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Hero section                                                        */
/* ------------------------------------------------------------------ */

export default function HeroSection() {
  return (
    <section
      className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-5 py-24"
      aria-label="Hero"
    >
      {/* Animated background */}
      <HeroBackground />

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-7 text-center"
        variants={CONTAINER_VARIANTS}
        initial="hidden"
        animate="show"
      >

        {/* Badge */}
        <motion.div variants={ITEM_VARIANTS}>
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-electric-300"
            style={{
              background: "rgba(37,99,235,0.10)",
              border: "1px solid rgba(59,130,246,0.28)",
              boxShadow: "0 0 14px rgba(59,130,246,0.12)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-electric-400"
              style={{ animation: "orb-breathe-fast 2s ease-in-out infinite" }}
            />
            Introducing Gnosis AI
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={ITEM_VARIANTS}
          className="max-w-3xl text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="block text-crisp">Knowledge,</span>
          <span className="block text-gradient-electric">Illuminated.</span>
        </motion.h1>

        {/* Sub-copy */}
        <motion.p
          variants={ITEM_VARIANTS}
          className="max-w-xl text-lg leading-relaxed text-steel sm:text-xl"
        >
          Gnosis is your intelligent companion for deep research, creative
          thinking, and precise answers — powered by state-of-the-art AI.
        </motion.p>

        {/* CTA row */}
        <motion.div
          variants={ITEM_VARIANTS}
          className="flex flex-col items-center gap-3.5 sm:flex-row sm:gap-4"
        >
          <PrimaryButton />
          <SecondaryButton />
        </motion.div>

        {/* Stats */}
        <motion.div variants={ITEM_VARIANTS}>
          <StatsRow />
        </motion.div>

      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-hidden="true"
      >
        <div
          className="flex h-10 w-6 items-start justify-center rounded-full pt-2"
          style={{ border: "1.5px solid rgba(59,130,246,0.2)" }}
        >
          <motion.div
            className="h-1.5 w-1 rounded-full bg-electric-400"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

    </section>
  )
}
