"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <Image
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&h=1200&fit=crop&crop=center&q=85"
          alt="Beautiful home in Provo Utah neighborhood"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Multi-layer overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/30 via-transparent to-navy/60" />
      </motion.div>

      {/* Animated content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16"
        style={{ y: textY, opacity }}
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-gold text-xs font-semibold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Serving Provo &amp; Utah County
            </span>
          </motion.div>

          <motion.h1
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            className="text-white font-900 text-5xl sm:text-6xl lg:text-7xl leading-[1.05] mb-6"
          >
            Protecting
            <span className="block text-gold">What Matters</span>
            <span className="block">Most</span>
          </motion.h1>

          <motion.p
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
            className="text-white/80 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl"
          >
            Personalized health, life, auto, and home insurance solutions designed
            around your family's unique needs. Trusted by hundreds of Utah families.
          </motion.p>

          <motion.div
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.65, ease: "easeOut" }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="bg-gold text-navy font-700 px-8 py-4 rounded-full text-sm uppercase tracking-widest transition-all duration-300 hover:bg-yellow-400 hover:shadow-xl hover:-translate-y-1 active:translate-y-0"
            >
              Get My Free Quote
            </a>
            <a
              href="#services"
              className="border-2 border-white/70 text-white font-600 px-8 py-4 rounded-full text-sm uppercase tracking-widest transition-all duration-300 hover:bg-white hover:text-navy hover:border-white hover:shadow-lg hover:-translate-y-1"
            >
              Our Services
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
}
