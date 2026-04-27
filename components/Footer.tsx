"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#070f24] text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center">
                <svg className="w-5 h-5 text-navy" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
              </div>
              <span className="text-white font-800 text-lg tracking-tight">
                Dawson <span className="text-gold">Insurance</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Protecting Utah families with personalized insurance
              solutions since 2009. Licensed and trusted in Provo, UT.
            </p>
            <div className="flex gap-3">
              {["f", "in", "✉"].map((s, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-gold hover:text-navy hover:border-gold transition-all cursor-pointer text-xs font-700"
                >
                  {s}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white font-700 text-sm uppercase tracking-widest mb-5">Coverage</h4>
            <ul className="flex flex-col gap-2.5">
              {["Health Insurance", "Life Insurance", "Auto Insurance", "Home Insurance", "Get a Free Quote"].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-sm hover:text-gold transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <h4 className="text-white font-700 text-sm uppercase tracking-widest mb-5">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "About Us", href: "#about" },
                { label: "Why Choose Us", href: "#about" },
                { label: "Client Reviews", href: "#testimonials" },
                { label: "Contact Us", href: "#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm hover:text-gold transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white font-700 text-sm uppercase tracking-widest mb-5">Contact</h4>
            <div className="flex flex-col gap-3 text-sm">
              <p>📍 Provo, Utah 84601</p>
              <p>📞 (801) 555-0100</p>
              <p>✉️ info@dawsoninsurance.com</p>
              <p>🕐 Mon–Fri: 8am–6pm</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {year} Dawson Insurance. All rights reserved. Licensed in Utah.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Licensing</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
