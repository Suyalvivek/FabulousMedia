import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-5xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-3xl bg-black border border-white/10 p-8 lg:p-16">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

            <div className="relative z-10">
              {/* Header */}
              <motion.div variants={itemVariants} className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  Ready to Transform
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-500">
                    Your Growth Story?
                  </span>
                </h2>
                <p className="text-lg text-white/80 max-w-2xl mx-auto">
                  Join 500+ brands that trust Fabulous Media to drive real
                  business results. Let's start your success journey today.
                </p>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap justify-center gap-4 mb-12"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white px-8 py-6 text-base font-semibold rounded-full shadow-lg shadow-red-500/40 transition-all duration-300 hover:shadow-red-500/60 hover:scale-105"
                >
                  <Calendar className="mr-2 w-5 h-5" />
                  Book a Free Consultation
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white
hover:bg-white/15
bg-white/5
px-8 py-6 text-base font-semibold rounded-full
backdrop-blur-md
transition-all duration-300"
                >
                  View Our Portfolio
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>

              {/* Contact Options */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap justify-center items-center gap-6 lg:gap-12"
              >
                <a
                  href="tel:+917654484444"
                  className="flex items-center gap-3 text-gray-200 hover:text-red-400 transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="font-medium">+91 76544 84444</span>
                </a>

                <a
                  href="mailto:hello@fabulousmedia.in"
                  className="flex items-center gap-3 text-gray-200 hover:text-red-400 transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="font-medium">hello@fabulousmedia.in</span>
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
