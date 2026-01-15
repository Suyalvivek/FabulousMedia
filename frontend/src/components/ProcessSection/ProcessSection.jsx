import { motion } from "framer-motion";
import {
  Search,
  Lightbulb,
  Rocket,
  BarChart3,
} from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Discovery & Audit",
    desc: "We deep dive into your business, market, competitors, and digital presence to identify opportunities.",
    icon: Search,
  },
  {
    step: "02",
    title: "Strategy & Planning",
    desc: "We craft a customized 360° marketing strategy aligned with your goals and audience.",
    icon: Lightbulb,
  },
  {
    step: "03",
    title: "Execute & Launch",
    desc: "Our expert team brings strategy to life with creative, performance-driven campaigns.",
    icon: Rocket,
  },
  {
    step: "04",
    title: "Optimize & Scale",
    desc: "Continuous monitoring, A/B testing, and optimization to maximize ROI.",
    icon: BarChart3,
  },
];

export default function ProcessSection() {
  return (
    <section
      className="
        relative py-32
        bg-gradient-to-b from-purple-900 via-purple-950 to-[#0b0b14]
        text-white overflow-hidden
      "
    >
      {/* Subtle grid (reduced) */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-4 py-2 mb-4 text-sm rounded-full bg-white/10 border border-white/20">
            Our Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold">
            How We Drive <span className="text-orange-400">Your Growth</span>
          </h2>
          <p className="mt-4 text-white/70">
            A proven methodology refined over 17 years to deliver consistent,
            scalable results.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="
                relative rounded-2xl p-8
                bg-white/5 backdrop-blur-xl
                border border-white/10
                hover:bg-white/10 transition
              "
            >
              <div className="absolute top-6 right-6 text-white/10 text-6xl font-bold">
                {item.step}
              </div>

              <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-6">
                <item.icon className="w-6 h-6 text-orange-400" />
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}