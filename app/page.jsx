"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  BarChart3,
  Check,
  Code2,
  Crown,
  Layers3,
  MousePointer2,
  Play,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const plans = [
  {
    name: "Starter",
    badge: "For new teams",
    monthly: "$19",
    yearly: "$15",
    description: "Essential tools for launching a small software product.",
    cta: "Start Starter",
    featured: false,
    features: ["3 active projects", "Basic product editor", "Community support", "Export pricing screen"],
  },
  {
    name: "Growth",
    badge: "Most popular",
    monthly: "$49",
    yearly: "$39",
    description: "Advanced collaboration, analytics and plan comparison tools.",
    cta: "Choose Growth",
    featured: true,
    features: ["Unlimited projects", "AI plan descriptions", "Advanced feature matrix", "Priority support"],
  },
  {
    name: "Enterprise",
    badge: "Scale ready",
    monthly: "$129",
    yearly: "$99",
    description: "Security, governance and custom workflows for larger teams.",
    cta: "Talk to Sales",
    featured: false,
    features: ["SSO-ready workspace", "Dedicated success manager", "Approval workflows", "Custom plan logic"],
  },
];

const featureRows = [
  ["Visual pricing editor", "Basic", "Advanced", "Custom"],
  ["Absolute positioned badges", "Included", "Included", "Included"],
  ["Feature comparison matrix", "Limited", "Full", "Full + custom"],
  ["Team collaboration", "1 seat", "10 seats", "Unlimited"],
  ["Security controls", "Standard", "Advanced", "Enterprise"],
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

export default function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <nav className="nav-bar">
          <motion.div
            className="brand"
            initial={{ opacity: 0, x: -22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="brand-icon">
              <Code2 size={22} />
            </span>
            <span>Teleperform</span>
          </motion.div>

          <motion.a
            href="#pricing"
            className="nav-cta"
            initial={{ opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            View pricing
          </motion.a>
        </nav>

        <motion.div
          className="hero-grid"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <div className="hero-copy">
            <motion.div className="eyebrow" variants={item}>
              <Sparkles size={16} />
              Software pricing matrix showcase
            </motion.div>

            <motion.h1 variants={item}>
              Build a polished product pricing screen with animated tiers.
            </motion.h1>

            <motion.p variants={item}>
              A clean multi-tier landing interface featuring an empty editor
              workspace, three competitive pricing cards, structural Flexbox
              alignment, absolute positioned badges and detailed feature lists.
            </motion.p>

            <motion.div className="hero-actions" variants={item}>
              <a href="#pricing" className="primary-button">
                Explore plans
                <MousePointer2 size={18} />
              </a>
              <a href="#editor" className="secondary-button">
                <Play size={18} />
                Preview editor
              </a>
            </motion.div>

            <motion.div className="hero-stats" variants={item}>
              <div>
                <strong>3</strong>
                <span>Pricing tiers</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Responsive layout</span>
              </div>
              <div>
                <strong>UI</strong>
                <span>Ready component</span>
              </div>
            </motion.div>
          </div>

          <motion.div className="hero-preview" variants={item}>
            <div className="floating-card card-one">
              <Crown size={18} />
              Growth plan highlighted
            </div>
            <div className="floating-card card-two">
              <BadgeCheck size={18} />
              Clean feature matrix
            </div>

            <div className="browser-frame">
              <div className="browser-top">
                <span />
                <span />
                <span />
              </div>
              <div className="preview-content">
                <div className="preview-heading" />
                <div className="preview-row">
                  <div className="preview-card small" />
                  <div className="preview-card active" />
                  <div className="preview-card small" />
                </div>
                <div className="preview-table">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="showcase-section" id="editor">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <span className="eyebrow">
            <Layers3 size={16} />
            Empty editor workspace
          </span>
          <h2>Start with a clean editor area, then present structured pricing.</h2>
        </motion.div>

        <div className="workspace-layout">
          <motion.div
            className="editor-panel"
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
          >
            <div className="editor-toolbar">
              <span />
              <span />
              <span />
              <button>Empty editor</button>
            </div>
            <div className="empty-editor">
              <div className="editor-icon">
                <Zap size={28} />
              </div>
              <h3>Begin from a blank space</h3>
              <p>
                The interface keeps the creation area visually empty first,
                making the pricing structure feel intentional and easy to scan.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="feature-panel"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
          >
            <div className="mini-feature">
              <ShieldCheck />
              <div>
                <h3>Independent padding</h3>
                <p>Each plan card has its own spacing system for clean hierarchy.</p>
              </div>
            </div>
            <div className="mini-feature">
              <BarChart3 />
              <div>
                <h3>Column borders</h3>
                <p>Subtle separators keep the three tiers aligned and readable.</p>
              </div>
            </div>
            <div className="mini-feature">
              <BadgeCheck />
              <div>
                <h3>Positioned badges</h3>
                <p>Badges are placed absolutely for a premium SaaS-style interface.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pricing-section" id="pricing">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <span className="eyebrow">
            <Crown size={16} />
            Three competitive tiers
          </span>
          <h2>Pricing plans designed for quick comparison.</h2>
        </motion.div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <motion.article
              className={`pricing-card ${plan.featured ? "featured-card" : ""}`}
              key={plan.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              whileHover={{ y: -10 }}
            >
              <span className="plan-badge">{plan.badge}</span>

              <div className="plan-header">
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </div>

              <div className="price-line">
                <strong>{plan.monthly}</strong>
                <span>/ month</span>
              </div>

              <button className={plan.featured ? "plan-button active" : "plan-button"}>
                {plan.cta}
              </button>

              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={18} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="matrix-section">
        <motion.div
          className="matrix-card"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <div className="matrix-header">
            <div>
              <span className="eyebrow">
                <BarChart3 size={16} />
                Feature matrix
              </span>
              <h2>Detailed plan comparison</h2>
            </div>
            <a className="secondary-button" href="#pricing">Back to pricing</a>
          </div>

          <div className="comparison-table">
            <div className="table-row table-heading">
              <span>Feature</span>
              <span>Starter</span>
              <span>Growth</span>
              <span>Enterprise</span>
            </div>

            {featureRows.map((row) => (
              <div className="table-row" key={row[0]}>
                {row.map((cell) => (
                  <span key={cell}>{cell}</span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="final-section">
        <motion.div
          className="final-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <h2>Ready-to-deliver responsive component.</h2>
          <p>
            This screen is built as a polished SaaS landing component with clean
            spacing, readable plan hierarchy, motion effects and production-ready structure.
          </p>
          <a className="primary-button" href="#pricing">
            Review final component
            <Sparkles size={18} />
          </a>
        </motion.div>
      </section>
    </main>
  );
}
