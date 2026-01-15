import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  BarChart3, 
  Palette, 
  Globe, 
  Video, 
  Megaphone,
  TrendingUp,
  Users,
  ArrowUpRight,
  Play,
  X
} from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function ServicesSection() {
  const [showVideo, setShowVideo] = useState(false);
  
  const services = [
    {
      icon: Search,
      title: "SEO & Search Marketing",
      description: "Dominate search rankings with data-driven SEO strategies that drive organic traffic and conversions."
    },
    {
      icon: Megaphone,
      title: "Paid Advertising",
      description: "Maximize ROI with targeted PPC campaigns across Google, Meta, LinkedIn and more."
    },
    {
      icon: Palette,
      title: "Brand & Creative Design",
      description: "Build memorable brand identities with stunning visuals that resonate with your audience."
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Create high-converting websites that deliver seamless user experiences and drive results."
    },
    {
      icon: Video,
      title: "Video Production",
      description: "Engage audiences with compelling video content from concept to final delivery."
    },
    {
      icon: BarChart3,
      title: "Analytics & CRO",
      description: "Turn data into insights with advanced analytics and conversion rate optimization."
    },
    {
      icon: Users,
      title: "Social Media Marketing",
      description: "Build engaged communities and drive brand awareness across all social platforms."
    },
    {
      icon: TrendingUp,
      title: "Revenue Marketing",
      description: "Align marketing efforts with revenue goals using performance-first strategies."
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#FAFAFA] relative">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16 lg:mb-20">
            <span className="inline-block px-4 py-1.5 rounded-full bg-black text-white text-sm font-semibold mb-6">
              Our Services
            </span>
            <div className="relative inline-block">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-6 leading-tight">
                360° Digital Marketing
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-500">
                  Solutions
                </span>
              </h2>
              <button
                onClick={() => setShowVideo(true)}
                className="absolute -right-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-red-500 to-rose-500 flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 group"
                aria-label="Play video"
              >
                <Play className="w-5 h-5 text-white fill-white group-hover:scale-110 transition-transform" />
              </button>
            </div>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Comprehensive marketing services designed to accelerate your growth at every touchpoint of the customer journey.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group cursor-pointer"
              >
                <div className="h-full p-6 lg:p-7 rounded-2xl bg-white border border-black/10 hover:border-black/20 hover:shadow-lg hover:-translate-y-1 relative overflow-hidden transition-all duration-500">
                  {/* Hover Background */}
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 group-hover:bg-red-500 group-hover:text-white flex items-center justify-center mb-5 transition-all duration-300">
                      <service.icon className="w-6 h-6" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-black group-hover:text-white mb-3 transition-colors duration-300">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-700 group-hover:text-white/70 text-sm leading-relaxed transition-colors duration-300">
                      {service.description}
                    </p>

                    {/* Arrow */}
                    <div className="mt-5 flex items-center text-red-500 group-hover:text-red-400 font-medium text-sm">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Learn More</span>
                      <ArrowUpRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Video Modal */}
          <AnimatePresence>
            {showVideo && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                onClick={() => setShowVideo(false)}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setShowVideo(false)}
                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 flex items-center justify-center transition-colors duration-300"
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>
                  <video
                    className="w-full h-full object-cover"
                    src="/videos/nyc-balloon.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}