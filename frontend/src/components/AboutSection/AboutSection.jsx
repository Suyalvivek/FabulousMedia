import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const textX = useTransform(scrollYProgress, [0.2, 0.6], ["0%", "-10%"]);
  const textOpacity = useTransform(scrollYProgress, [0.2, 0.6], [1, 0.9]);
  const videoOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="
        relative overflow-hidden py-40
        bg-gradient-to-b from-purple-950 via-[#0b0b14] to-black
        text-white
      "
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div style={{ x: textX, opacity: textOpacity }}>
            <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
              We are an <br />
              <span className="text-white/60">invite-only agency</span>
            </h2>

            <p className="mt-6 text-white/70 text-lg max-w-xl">
              We collaborate with brands who value craft, strategy, and long-term
              impact. Every partnership is intentional and outcome-driven.
            </p>
          </motion.div>

          {/* Video */}
          <motion.div style={{ opacity: videoOpacity }}>
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
               <iframe

                className="absolute inset-0 w-full h-full"

                src="https://www.youtube.com/embed/nO6Nvu9Msg0?autoplay=1&mute=1&loop=1&controls=0&modestbranding=1&playlist=nO6Nvu9Msg0"

                title="About Video"

                allow="autoplay; encrypted-media"

                frameBorder="0"

              />
            </div>

            <p className="mt-3 text-sm text-white/40">
              Our approach to storytelling & brand building
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}