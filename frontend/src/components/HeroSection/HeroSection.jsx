import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // ✅ ONLY background reacts slightly (content stays)
  const videoOpacity = useTransform(scrollYProgress, [0, 0.6], [0.45, 0.25]);
  const videoScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.05]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen pt-28 flex items-center overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900"
    >
      {/* Background Video */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ opacity: videoOpacity, scale: videoScale }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/60 via-purple-900/60 to-slate-900/60 z-10" />
        <iframe
          className="absolute inset-0 w-full h-full pointer-events-none"
          src="https://www.youtube.com/embed/onaFfqf_9GM?autoplay=1&mute=1&loop=1&playlist=onaFfqf_9GM&controls=0&rel=0&modestbranding=1&playsinline=1"
          title="Background Video"
          allow="autoplay; encrypted-media"
          style={{ transform: "scale(1.1)" }}
        />
      </motion.div>

      {/* Ambient Effects + Grid */}
      <div className="absolute inset-0 z-[1]">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(251,146,60,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,0.05)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Content */}
      <motion.div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-orange-400/30 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span className="text-sm text-white font-medium">
                360° Marketing Excellence Since 2008
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1]">
              <span className="text-white">We Drive </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-400 to-orange-500">
                Revenue,
              </span>
              <br />
              <span className="text-white">Not Just </span>
              <span className="text-gray-300">Followers</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-200 max-w-xl leading-relaxed">
              Transform your digital presence with intelligent marketing
              strategies that deliver measurable business results across
              India, US, UK, Canada & UAE.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-6 rounded-full shadow-lg hover:scale-105 transition"
              >
                Let’s Grow Together
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>

              <Button
                variant="outline"
                onClick={() => setShowVideoModal(true)}
                className="border-white/40 text-white bg-white/10 backdrop-blur-md hover:bg-white hover:text-black transition"
              >
                Watch Full Story
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-white/20">
              {[
                { value: "17+", label: "Years Experience" },
                { value: "500+", label: "Happy Clients" },
                { value: "5", label: "Countries Served" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl lg:text-4xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT VISUAL (RESTORED) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Rings */}
              <div className="absolute inset-0 rounded-full border border-orange-500/20 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full border border-orange-500/10" />
              <div className="absolute inset-8 rounded-full border border-white/5" />

              {/* Center */}
              <div className="absolute inset-12 rounded-full bg-gradient-to-br from-indigo-900/80 to-purple-900/80 backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-2xl">
                <div className="text-center space-y-4 p-8">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center shadow-lg">
                    <span className="text-3xl font-bold text-white">FM</span>
                  </div>
                  <p className="text-xl font-semibold text-white">
                    Fabulous Media
                  </p>
                  <p className="text-sm text-gray-200">
                    360° Marketing Agency
                  </p>
                </div>
              </div>

              {/* Floating Tags */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-10 right-10 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20"
              >
                ROI Driven
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-20 left-0 px-4 py-2 rounded-lg bg-orange-500/30 backdrop-blur-md border border-orange-400/50"
              >
                Performance First
              </motion.div>

              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute bottom-10 right-20 px-4 py-2 rounded-lg bg-blue-500/20 backdrop-blur-md border border-blue-500/30"
              >
                Global Reach
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* VIDEO MODAL */}
      <AnimatePresence>
        {showVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setShowVideoModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowVideoModal(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/cbbSbD2CYZY?si=XRa6GmXpX6_E7lYx"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}