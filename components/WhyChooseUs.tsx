"use client";

import { motion } from "framer-motion";

const reasons = [
  {
    icon: "🏆",
    title: "Unbiased, Independent Advice",
    description:
      "We're not tied to any single carrier. We shop dozens of top-rated insurers to find you the best coverage at the lowest price — period.",
  },
  {
    icon: "🤝",
    title: "Personalized Service",
    description:
      "You're not a policy number here. We take the time to understand your family's needs and craft coverage that actually fits your life.",
  },
  {
    icon: "⚡",
    title: "Fast, Hassle-Free Quotes",
    description:
      "Get a personalized quote within 24 hours. We handle all the paperwork so you can focus on what matters — your family.",
  },
  {
    icon: "📞",
    title: "Claims Support When You Need It",
    description:
      "When the unexpected happens, we're your advocate. We walk you through every step of the claims process so you get what you deserve.",
  },
  {
    icon: "💰",
    title: "Competitive Rates",
    description:
      "Most clients save 20–30% by switching through us. We leverage our relationships with top carriers to negotiate the best possible rates.",
  },
  {
    icon: "📍",
    title: "Local Provo Expertise",
    description:
      "We know Utah. We understand local regulations, common risks in our area, and what Utah County families need from their coverage.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header — slides from left */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          <p className="section-label">Why Dawson Insurance</p>
          <h2 className="section-title max-w-xl">
            Insurance Made Simple.<br />Coverage You Can Trust.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ x: i % 2 === 0 ? -60 : 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: (i % 3) * 0.1 }}
              className="group p-7 rounded-2xl border border-gray-100 hover:border-blue-pale hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 bg-white"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-lightest flex items-center justify-center text-2xl mb-5 group-hover:bg-blue-pale transition-colors">
                {reason.icon}
              </div>
              <h3 className="text-navy font-700 text-lg mb-3">{reason.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500 mb-6 text-lg">
            Ready to experience the Dawson difference?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gold text-navy font-700 px-10 py-4 rounded-full text-sm uppercase tracking-widest transition-all duration-300 hover:bg-yellow-400 hover:shadow-xl hover:-translate-y-1 group"
          >
            Get My Free Quote Today
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
