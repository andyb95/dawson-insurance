"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useState } from "react";

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  insuranceType: string;
  bestTime: string;
  message: string;
};

const coverageTypes = [
  "Health Insurance",
  "Life Insurance",
  "Auto Insurance",
  "Home Insurance",
  "Multiple Types",
  "Not Sure Yet",
];

const bestTimes = ["Morning (8am–12pm)", "Afternoon (12pm–5pm)", "Evening (5pm–8pm)"];

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-navy relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, white 2px, transparent 0)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-gold font-semibold text-sm uppercase tracking-[0.2em] mb-3">Get In Touch</p>
          <h2 className="text-white font-800 text-3xl md:text-4xl lg:text-5xl leading-tight mb-5">
            Get Your Free Quote Today
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Fill out the form and we&apos;ll reach out within one business day.
            There&apos;s no obligation — just honest guidance.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Form — slides from left */}
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-3/5"
          >
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl">
              {status === "success" ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-navy font-800 text-2xl mb-3">Message Sent!</h3>
                  <p className="text-gray-500 mb-6">We&apos;ll be in touch within one business day to discuss your coverage options.</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-blue-brand font-600 text-sm underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-navy font-600 text-sm mb-1.5">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        {...register("fullName", { required: "Name is required" })}
                        placeholder="John Smith"
                        className={`w-full border rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-brand/30 focus:border-blue-brand transition-colors ${
                          errors.fullName ? "border-red-300" : "border-gray-200"
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-red-400 text-xs mt-1">{errors.fullName.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-navy font-600 text-sm mb-1.5">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        {...register("email", {
                          required: "Email is required",
                          pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
                        })}
                        type="email"
                        placeholder="john@example.com"
                        className={`w-full border rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-brand/30 focus:border-blue-brand transition-colors ${
                          errors.email ? "border-red-300" : "border-gray-200"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Phone + Coverage Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-navy font-600 text-sm mb-1.5">
                        Phone Number <span className="text-red-400">*</span>
                      </label>
                      <input
                        {...register("phone", { required: "Phone is required" })}
                        type="tel"
                        placeholder="(801) 555-0100"
                        className={`w-full border rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-brand/30 focus:border-blue-brand transition-colors ${
                          errors.phone ? "border-red-300" : "border-gray-200"
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-navy font-600 text-sm mb-1.5">
                        Insurance Type <span className="text-red-400">*</span>
                      </label>
                      <select
                        {...register("insuranceType", { required: "Please select a type" })}
                        className={`w-full border rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-brand/30 focus:border-blue-brand transition-colors bg-white ${
                          errors.insuranceType ? "border-red-300" : "border-gray-200"
                        }`}
                      >
                        <option value="">Select coverage...</option>
                        {coverageTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      {errors.insuranceType && (
                        <p className="text-red-400 text-xs mt-1">{errors.insuranceType.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Best time */}
                  <div>
                    <label className="block text-navy font-600 text-sm mb-1.5">Best Time to Call</label>
                    <div className="flex flex-wrap gap-2.5">
                      {bestTimes.map((time) => (
                        <label key={time} className="flex items-center gap-2 cursor-pointer group">
                          <input
                            {...register("bestTime")}
                            type="radio"
                            value={time}
                            className="accent-blue-brand w-4 h-4 cursor-pointer"
                          />
                          <span className="text-gray-600 text-sm group-hover:text-navy transition-colors">{time}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-navy font-600 text-sm mb-1.5">
                      Additional Notes <span className="text-gray-400 font-400">(optional)</span>
                    </label>
                    <textarea
                      {...register("message")}
                      placeholder="Tell us about your family size, current coverage, or any specific questions..."
                      rows={4}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-brand/30 focus:border-blue-brand transition-colors resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-red-500 text-sm bg-red-50 rounded-lg px-4 py-3">
                      Something went wrong. Please try again or call us directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-navy text-white font-700 py-4 rounded-full text-sm uppercase tracking-widest transition-all duration-300 hover:bg-navy-light hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
                  >
                    {status === "sending" ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      "Send My Request"
                    )}
                  </button>

                  <p className="text-gray-400 text-xs text-center">
                    By submitting, you agree to be contacted by Dawson Insurance.
                    We respect your privacy and never share your information.
                  </p>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact info — slides from right */}
          <motion.div
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="w-full lg:w-2/5"
          >
            <div className="flex flex-col gap-8">
              {/* Contact cards */}
              {[
                {
                  icon: "📍",
                  title: "Our Office",
                  lines: ["Provo, Utah 84601", "Serving all of Utah County"],
                },
                {
                  icon: "📞",
                  title: "Give Us a Call",
                  lines: ["(801) 555-0100", "Mon–Fri 8am–6pm, Sat 9am–2pm"],
                },
                {
                  icon: "✉️",
                  title: "Email Us",
                  lines: ["info@dawsoninsurance.com", "We respond within 24 hours"],
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ x: 60, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                  className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="text-2xl">{item.icon}</div>
                  <div>
                    <p className="text-white font-700 text-sm mb-1">{item.title}</p>
                    {item.lines.map((line) => (
                      <p key={line} className="text-white/60 text-sm">{line}</p>
                    ))}
                  </div>
                </motion.div>
              ))}

              {/* Trust badges */}
              <div className="mt-4 p-5 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-white font-700 text-sm mb-4">Why Our Clients Trust Us</p>
                <div className="flex flex-col gap-3">
                  {[
                    "✅ No obligation, free consultations",
                    "✅ No pushy sales tactics — ever",
                    "✅ We work for you, not the insurers",
                    "✅ Local, familiar faces you can trust",
                  ].map((item) => (
                    <p key={item} className="text-white/70 text-sm">{item}</p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
