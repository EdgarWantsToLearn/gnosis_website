"use client"

import { motion } from "framer-motion"
import { type Variants } from "framer-motion"
import { Brain, BookOpen, Zap, Network } from "lucide-react"
import type { LucideIcon } from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Feature data                                                        */
/* ------------------------------------------------------------------ */

type Accent = {
  bg:     string   // icon-well background
  border: string   // icon-well border + card hover border
  icon:   string   // icon stroke colour
  glow:   string   // card hover glow colour
  shimmer:string   // top shimmer gradient midpoint
}

type Feature = {
  Icon:        LucideIcon
  title:       string
  description: string
  accent:      Accent
}

const FEATURES: Feature[] = [
  {
    Icon: Brain,
    title: "Deep Knowledge Retrieval",
    description:
      "Surface precise answers from vast knowledge bases instantly, powered by semantic search and contextual graph traversal.",
    accent: {
      bg:      "rgba(59, 130, 246, 0.10)",
      border:  "rgba(59, 130, 246, 0.35)",
      icon:    "#60a5fa",
      glow:    "rgba(59, 130, 246, 0.14)",
      shimmer: "#60a5fa",
    },
  },
  {
    Icon: BookOpen,
    title: "Contextual Memory",
    description:
      "Remembers the thread of your entire conversation, building coherent, evolving responses that never lose the plot.",
    accent: {
      bg:      "rgba(99, 102, 241, 0.10)",
      border:  "rgba(99, 102, 241, 0.35)",
      icon:    "#818cf8",
      glow:    "rgba(99, 102, 241, 0.14)",
      shimmer: "#818cf8",
    },
  },
  {
    Icon: Zap,
    title: "Blazing Fast Analysis",
    description:
      "Process complex documents, code, and datasets in milliseconds — raw speed meets clinical precision, every single time.",
    accent: {
      bg:      "rgba(0, 170, 255, 0.10)",
      border:  "rgba(0, 170, 255, 0.35)",
      icon:    "#00aaff",
      glow:    "rgba(0, 170, 255, 0.14)",
      shimmer: "#00aaff",
    },
  },
  {
    Icon: Network,
    title: "Multi-Modal Reasoning",
    description:
      "Understands text, code, and structured data together — connecting dots across domains with human-like intuition.",
    accent: {
      bg:      "rgba(139, 92, 246, 0.10)",
      border:  "rgba(139, 92, 246, 0.35)",
      icon:    "#a78bfa",
      glow:    "rgba(139, 92, 246, 0.14)",
      shimmer: "#a78bfa",
    },
  },
]

/* ------------------------------------------------------------------ */
/*  Motion variants                                                     */
/* ------------------------------------------------------------------ */

const HEADER_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
}

/* ------------------------------------------------------------------ */
/*  Feature card                                                        */
/* ------------------------------------------------------------------ */

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const { Icon, title, description, accent } = feature

  return (
    <motion.div
      /* ── Entrance from below ── */
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.65,
        delay: index * 0.10,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}
      /* ── Hover lift ── */
      whileHover={{ y: -7, transition: { duration: 0.25, ease: "easeOut" } }}
      /* ── CSS class drives border + glow + overlay transitions ── */
      className="feature-card flex flex-col gap-5 rounded-2xl p-6"
      style={{
        background: "rgba(18, 18, 32, 0.65)",
        backdropFilter: "blur(18px) saturate(180%)",
        WebkitBackdropFilter: "blur(18px) saturate(180%)",
        /* per-card CSS variables consumed by .feature-card CSS */
        ["--card-border" as string]: accent.border,
        ["--card-glow"   as string]: accent.glow,
      }}
    >
      {/* ── Absolute layers ── */}

      {/* Top shimmer line */}
      <div
        className="card-shimmer pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accent.shimmer} 50%, transparent 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Subtle background tint on hover */}
      <div
        className="card-tint pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background: `radial-gradient(ellipse at 30% 0%, ${accent.bg} 0%, transparent 65%)`,
        }}
        aria-hidden="true"
      />

      {/* ── Content (above absolute layers) ── */}

      {/* Icon well */}
      <div
        className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
        style={{
          background: accent.bg,
          border: `1px solid ${accent.border.replace("0.35", "0.25")}`,
          boxShadow: `0 0 16px ${accent.glow}`,
        }}
      >
        <Icon size={20} color={accent.icon} strokeWidth={1.75} aria-hidden="true" />
      </div>

      {/* Text */}
      <div className="relative z-10 flex flex-col gap-2">
        <h3 className="text-[0.9375rem] font-semibold leading-snug text-crisp">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-steel">
          {description}
        </p>
      </div>

      {/* Bottom-right decorative corner glow — very subtle */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 rounded-br-2xl opacity-40"
        style={{
          background: `radial-gradient(circle at 100% 100%, ${accent.bg} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Section                                                             */
/* ------------------------------------------------------------------ */

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:px-10"
      aria-labelledby="features-heading"
    >
      {/* Section ambient glow — central top */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-32 mx-auto h-64 w-full max-w-lg"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.08) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* ── Section header ── */}
        <motion.div
          className="mb-14 flex flex-col items-center gap-4 text-center sm:mb-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.10 } },
          }}
        >
          {/* Eyebrow */}
          <motion.p
            variants={HEADER_VARIANTS}
            className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-400"
          >
            Capabilities
          </motion.p>

          {/* Heading */}
          <motion.h2
            id="features-heading"
            variants={HEADER_VARIANTS}
            className="max-w-2xl text-[clamp(1.875rem,4vw,3rem)] font-extrabold leading-tight tracking-tight text-crisp"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Everything you need to{" "}
            <span className="text-gradient-electric">know more.</span>
          </motion.h2>

          {/* Sub-copy */}
          <motion.p
            variants={HEADER_VARIANTS}
            className="max-w-xl text-base leading-relaxed text-steel sm:text-[1.0625rem]"
          >
            Gnosis combines cutting-edge AI with an intuitive interface to
            give you a knowledge experience unlike any other.
          </motion.p>
        </motion.div>

        {/* ── Card grid ── */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}
