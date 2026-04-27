"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const credentials = [
  "Licensed Insurance Agent – Utah",
  "Health & Life Certified",
  "Member of the National Association of Insurance Agents",
  "Locally owned & operated in Provo, UT",
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-blue-lightest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Image — slides in from left */}
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-5/12 flex-shrink-0"
          >
            <div className="relative">
              {/* Main photo */}
              <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=720&fit=crop&crop=faces,top&q=85"
                  alt="Dawson Insurance Agent – Provo, Utah"
                  width={600}
                  height={720}
                  className="w-full h-[480px] sm:h-[560px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4">
                    <p className="text-white font-700 text-lg">Dawson Insurance</p>
                    <p className="text-white/70 text-sm">Licensed Insurance Agent, Provo UT</p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4, type: "spring", stiffness: 200 }}
                className="absolute -bottom-5 -right-5 bg-gold text-navy rounded-2xl px-5 py-4 shadow-xl"
              >
                <p className="font-900 text-2xl leading-none">15+</p>
                <p className="font-600 text-xs mt-0.5 uppercase tracking-wide">Years Serving<br />Utah Families</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Text content — slides in from right */}
          <motion.div
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="w-full lg:w-7/12"
          >
            <p className="section-label">About Us</p>
            <h2 className="section-title mb-6">
              Your Trusted Local<br />Insurance Partner
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              At Dawson Insurance, we believe that protecting your family shouldn&apos;t be
              complicated. Based right here in Provo, Utah, we&apos;ve spent over 15 years
              helping hundreds of families across Utah County find the right coverage
              at the right price.
            </p>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Unlike big national companies, we take the time to truly understand your
              situation. We shop dozens of top-rated carriers on your behalf, compare
              options side by side, and explain everything in plain language — so you
              can make a confident decision for your family.
            </p>

            {/* Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {credentials.map((cred, i) => (
                <motion.div
                  key={cred}
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: "easeOut" }}
                  className="flex items-start gap-3 bg-white rounded-xl p-3.5 shadow-card"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-pale flex items-center justify-center mt-0.5 flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-blue-brand" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-navy text-sm font-500 leading-snug">{cred}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-navy text-white font-700 px-8 py-3.5 rounded-full text-sm uppercase tracking-widest transition-all duration-300 hover:bg-navy-light hover:shadow-lg hover:-translate-y-0.5"
              >
                Schedule a Free Consultation
              </a>
              <a
                href="tel:+18015550100"
                className="flex items-center gap-2.5 text-navy font-600 text-sm hover:text-blue-brand transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-pale group-hover:bg-blue-pale/70 flex items-center justify-center transition-colors">
                  <svg className="w-4 h-4 text-navy" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <span>Call for a Free Quote</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
