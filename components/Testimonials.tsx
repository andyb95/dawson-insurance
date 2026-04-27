"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah & Mike Thompson",
    location: "Provo, UT",
    coverage: "Health & Life Insurance",
    avatar: "ST",
    quote:
      "Dawson Insurance made finding the right health plan for our growing family so easy. They explained everything clearly, never pressured us, and saved us over $400 a month compared to what we were paying before. We couldn't be happier!",
    stars: 5,
  },
  {
    name: "Carlos Mendez",
    location: "Orem, UT",
    coverage: "Auto & Home Insurance",
    avatar: "CM",
    quote:
      "I'd been with the same insurance company for 10 years thinking I was getting a good deal. Dawson reviewed my policies and found me better coverage for both my car and home — at $1,200 less per year. I only wish I'd called sooner.",
    stars: 5,
  },
  {
    name: "The Jensen Family",
    location: "Springville, UT",
    coverage: "Life Insurance",
    avatar: "JF",
    quote:
      "After our second child was born, we knew we needed to get serious about life insurance but had no idea where to start. Dawson walked us through everything, never made us feel rushed, and helped us find a policy that gives us real peace of mind.",
    stars: 5,
  },
  {
    name: "Patricia Olsen",
    location: "Provo, UT",
    coverage: "Home Insurance",
    avatar: "PO",
    quote:
      "When our basement flooded last winter, I was terrified about the claim process. Dawson was on the phone with me within the hour, guided me through every step, and made sure our claim was paid quickly and fairly. Truly exceptional service.",
    stars: 5,
  },
  {
    name: "David & Amy Lowe",
    location: "Mapleton, UT",
    coverage: "Health Insurance",
    avatar: "DL",
    quote:
      "We were self-employed and overwhelmed by ACA marketplace options. Dawson sorted through everything, found us a plan with great coverage for our family of five, and the price was better than anything we had found on our own.",
    stars: 5,
  },
  {
    name: "Robert Kim",
    location: "Provo, UT",
    coverage: "Auto Insurance",
    avatar: "RK",
    quote:
      "Professional, responsive, and genuinely helpful. Dawson answered all my questions without making me feel like I was being sold to. Got my auto policy set up same day at a rate that beat everyone else I had quoted.",
    stars: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-gold fill-gold" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-blue-lightest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header — slides from right */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="section-label">Client Reviews</p>
          <h2 className="section-title mb-4">
            Real Stories from<br />Real Utah Families
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} className="w-5 h-5 text-gold fill-gold" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="text-navy font-700 text-lg">5.0</span>
            <span className="text-gray-400 text-sm">· 200+ Google Reviews</span>
          </div>
        </motion.div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ x: i % 2 === 0 ? -60 : 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: (i % 3) * 0.1 }}
              className="bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Quote icon */}
              <div className="text-blue-pale mb-4">
                <svg className="w-8 h-8 fill-current opacity-60" viewBox="0 0 24 24">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                </svg>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="border-t border-gray-100 pt-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-navy to-navy-light flex items-center justify-center text-white font-700 text-sm flex-shrink-0">
                  {t.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-navy font-700 text-sm truncate">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.location}</p>
                </div>
                <div className="flex-shrink-0">
                  <StarRating count={t.stars} />
                  <p className="text-blue-brand text-xs mt-1 font-500">{t.coverage}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
