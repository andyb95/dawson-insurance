"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  {
    id: "health",
    title: "Health Insurance",
    description:
      "Comprehensive health coverage for individuals and families. We compare top plans to find the perfect balance of coverage and affordability for your unique situation.",
    highlights: ["Individual & Family Plans", "ACA Marketplace Coverage", "Preventive Care Included", "Prescription Benefits"],
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=700&h=500&fit=crop&q=80",
    alt: "Family with health insurance coverage",
    icon: HeartIcon,
    color: "from-blue-500 to-blue-600",
    bg: "bg-blue-50",
    dir: "left",
  },
  {
    id: "life",
    title: "Life Insurance",
    description:
      "Secure your family's financial future with the right life insurance plan. From term to whole life, we guide you to coverage that fits your goals and budget.",
    highlights: ["Term Life Coverage", "Whole Life Policies", "Final Expense Plans", "Tax-Advantaged Benefits"],
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700&h=500&fit=crop&q=80",
    alt: "Happy family protected by life insurance",
    icon: FamilyIcon,
    color: "from-navy to-navy-mid",
    bg: "bg-blue-lightest",
    dir: "right",
  },
  {
    id: "auto",
    title: "Auto Insurance",
    description:
      "Drive with confidence knowing you're fully protected. We shop multiple carriers to get you the best auto coverage at the most competitive rates in Utah.",
    highlights: ["Liability Coverage", "Collision & Comprehensive", "Uninsured Motorist", "Roadside Assistance"],
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=700&h=500&fit=crop&q=80",
    alt: "Auto insurance coverage for your vehicle",
    icon: CarIcon,
    color: "from-blue-600 to-blue-700",
    bg: "bg-blue-50",
    dir: "left",
  },
  {
    id: "home",
    title: "Home Insurance",
    description:
      "Your home is your biggest investment — protect it properly. Get customized coverage for your house, belongings, and personal liability all in one policy.",
    highlights: ["Dwelling Protection", "Personal Property Coverage", "Liability Protection", "Natural Disaster Add-ons"],
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=700&h=500&fit=crop&q=80",
    alt: "Home insurance for your property in Provo Utah",
    icon: HomeIcon,
    color: "from-navy to-navy-light",
    bg: "bg-blue-lightest",
    dir: "right",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <p className="section-label">What We Offer</p>
          <h2 className="section-title mb-5">
            Complete Coverage for<br />Every Stage of Life
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            From safeguarding your health to protecting your home, we offer personalized
            insurance solutions that give you and your family true peace of mind.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="flex flex-col gap-24">
          {services.map((svc, idx) => (
            <ServiceCard key={svc.id} service={svc} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const isLeft = service.dir === "left";

  return (
    <div className={`flex flex-col ${isLeft ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12 lg:gap-16`}>
      {/* Image — slides from image side */}
      <motion.div
        initial={{ x: isLeft ? -80 : 80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full lg:w-1/2 flex-shrink-0"
      >
        <div className="relative rounded-2xl overflow-hidden shadow-card-hover group">
          <Image
            src={service.image}
            alt={service.alt}
            width={700}
            height={500}
            className="w-full h-72 sm:h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
          {/* Floating icon badge */}
          <div className={`absolute top-5 ${isLeft ? "right-5" : "left-5"} w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-xl`}>
            <service.icon />
          </div>
        </div>
      </motion.div>

      {/* Content — slides from opposite side */}
      <motion.div
        initial={{ x: isLeft ? 80 : -80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="w-full lg:w-1/2"
      >
        <p className="section-label">{`0${index + 1} / Insurance`}</p>
        <h3 className="text-navy font-800 text-3xl lg:text-4xl mb-4">{service.title}</h3>
        <p className="text-gray-500 text-lg leading-relaxed mb-8">{service.description}</p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-gray-600 text-sm">
              <span className="w-5 h-5 rounded-full bg-blue-pale flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-blue-brand" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 bg-navy text-white font-600 px-7 py-3 rounded-full text-sm uppercase tracking-widest transition-all duration-300 hover:bg-navy-light hover:shadow-lg hover:-translate-y-0.5 group"
        >
          Get a Quote
          <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>
      </motion.div>
    </div>
  );
}

function HeartIcon() {
  return (
    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
    </svg>
  );
}

function FamilyIcon() {
  return (
    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </svg>
  );
}
