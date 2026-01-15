import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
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

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "Fabulous Media transformed our digital presence completely. Their ROI-focused approach helped us achieve 3x growth in just 8 months.",
      author: "Rahul Sharma",
      position: "CEO, TechStartup India",
      rating: 5,
    },
    {
      quote:
        "The team's expertise in performance marketing is unmatched. They don't just deliver campaigns, they deliver results that matter.",
      author: "Sarah Johnson",
      position: "Marketing Director, Global Retail Co.",
      rating: 5,
    },
    {
      quote:
        "Working with Fabulous Media has been a game-changer. Their strategic approach and transparent reporting set them apart.",
      author: "Ahmed Al-Hassan",
      position: "Founder, Dubai Ventures",
      rating: 5,
    },
  ];

  const clients = ["ASM", "VIDYA", "Halo Homes", "CAA", "REIM", "ALA"];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-orange-50/30 to-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Section Header */}

          {/* Testimonials Carousel */}
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
            <div className="relative bg-white rounded-3xl shadow-xl shadow-gray-100 p-8 lg:p-12 border border-gray-100">
              {/* Quote Icon */}
              <div className="absolute top-8 left-8 lg:top-12 lg:left-12">
                <Quote className="w-12 h-12 text-coral-100" />
              </div>

              {/* Testimonial Content */}
              <div className="relative z-10 text-center pt-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Stars */}
                    <div className="flex justify-center gap-1 mb-6">
                      {[...Array(testimonials[activeIndex].rating)].map(
                        (_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 text-amber-400 fill-amber-400"
                          />
                        )
                      )}
                    </div>

                    {/* Quote */}
                    <p className="text-xl lg:text-2xl text-slate-700 font-medium leading-relaxed mb-8">
                      "{testimonials[activeIndex].quote}"
                    </p>

                    {/* Author */}
                    <div>
                      <p className="font-bold text-slate-900 text-lg">
                        {testimonials[activeIndex].author}
                      </p>
                      <p className="text-gray-500">
                        {testimonials[activeIndex].position}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="flex justify-center items-center gap-4 mt-10">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevTestimonial}
                  className="rounded-full border-gray-200 hover:border-orange-200 hover:bg-orange-50"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>

                {/* Dots */}
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === activeIndex
                          ? "w-8 bg-gradient-to-r from-orange-500 to-pink-500"
                          : "bg-gray-200 hover:bg-gray-300"
                      }`}
                    />
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextTestimonial}
                  className="rounded-full border-gray-200 hover:border-orange-200 hover:bg-orange-50"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
