import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

export default function PortfolioSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const portfolioItems = [
    {
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69686b4da68f3185159be716/968ad1bf2_recentwork1.jpg",
      title: "Brand Identity & Social Media",
      category: "Branding"
    },
    {
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69686b4da68f3185159be716/743571b30_recentwork2.jpg",
      title: "Digital Campaign Design",
      category: "Marketing"
    },
    {
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69686b4da68f3185159be716/347a62bbf_recentwork3.jpg",
      title: "Wedding Venue Marketing",
      category: "Hospitality"
    },
    {
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69686b4da68f3185159be716/e6e3e1785_recentwork4.jpg",
      title: "Social Media Strategy",
      category: "Social Media"
    },
    {
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69686b4da68f3185159be716/3cfed4f9f_recentwork5.jpg",
      title: "Healthcare Marketing",
      category: "Healthcare"
    },
    {
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69686b4da68f3185159be716/bc6162aab_recentwork6.jpg",
      title: "Museum & Cultural Marketing",
      category: "Culture"
    },
    {
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69686b4da68f3185159be716/792038ca5_recentwork7.jpg",
      title: "Real Estate Marketing",
      category: "Real Estate"
    },
    {
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69686b4da68f3185159be716/ff06f62b0_recentwork8.jpg",
      title: "Women Empowerment Initiative",
      category: "Social Impact"
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-white via-orange-50/30 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-60" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16 lg:mb-20">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm font-semibold mb-6">
              Our Work
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Recent Projects That
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
                Delivered Results
              </span>
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              From brand identity to digital campaigns, we've helped businesses across industries achieve their marketing goals.
            </p>
          </motion.div>

          {/* Portfolio Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  {/* Image Container */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent transition-opacity duration-500 ${
                      hoveredIndex === index ? 'opacity-90' : 'opacity-0'
                    }`} />
                    
                    {/* Content Overlay */}
                    <div className={`absolute inset-0 flex flex-col justify-end p-6 transition-all duration-500 ${
                      hoveredIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                    }`}>
                      <span className="inline-block px-3 py-1 rounded-full bg-orange-500/90 text-white text-xs font-semibold mb-3 w-fit">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                      <div className="flex items-center text-orange-300 text-sm font-medium">
                        <span>View Project</span>
                        <ExternalLink className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105">
              View Full Portfolio
              <ExternalLink className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}