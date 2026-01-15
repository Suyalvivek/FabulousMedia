import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Clock, Users, Target, Zap } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function WhyChooseUsSection() {
  const stats = [
    { value: "17+", label: "Years of Excellence", icon: Clock },
    { value: "500+", label: "Happy Clients", icon: Users },
    { value: "95%", label: "Client Retention", icon: Target },
    { value: "10x", label: "Avg. ROI Delivered", icon: Zap }
  ];

  const differentiators = [
    {
      title: "ROI-Focused Approach",
      description: "Every strategy is designed to deliver measurable business results, not vanity metrics."
    },
    {
      title: "Dedicated Account Team",
      description: "Your success is our priority with a dedicated team of specialists for your account."
    },
    {
      title: "Transparent Reporting",
      description: "Real-time dashboards and detailed reports so you always know where you stand."
    },
    {
      title: "Global Expertise",
      description: "Experience across 5 countries with understanding of diverse market dynamics."
    },
    {
      title: "Agile & Adaptive",
      description: "We pivot quickly based on data to optimize performance continuously."
    },
    {
      title: "Creative Excellence",
      description: "Award-winning creative team that makes your brand unforgettable."
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16 lg:mb-20">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm font-semibold mb-6">
              Why Fabulous Media
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              What Sets Us
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
                Apart
              </span>
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              We don't just deliver clicks — we deliver business results. Here's why leading brands trust us with their growth.
            </p>
          </motion.div>

          {/* Stats Row */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16 lg:mb-20"
          >
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="relative group"
              >
                <div className="p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-indigo-900 to-purple-900 text-center hover:from-orange-500 hover:to-pink-500 transition-all duration-500">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-orange-300 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <p className="text-3xl lg:text-4xl font-bold text-white mb-2">{stat.value}</p>
                  <p className="text-sm text-gray-200 group-hover:text-white/90 transition-colors duration-300">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Differentiators Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {differentiators.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                <div className="h-full p-6 lg:p-8 rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50/50 to-white hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50 transition-all duration-500 hover:-translate-y-1">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300">
                      <CheckCircle2 className="w-5 h-5 text-orange-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Awards Badge */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100">
              <Award className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-semibold text-amber-700">Recognized by leading industry platforms for excellence in digital marketing</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}