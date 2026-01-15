import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Twitter, ArrowUpRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function FooterSection() {
  const services = [
    "SEO & Search Marketing",
    "Paid Advertising",
    "Brand & Creative Design",
    "Web Development",
    "Video Production",
    "Social Media Marketing"
  ];

  const company = [
    "About Us",
    "Our Team",
    "Careers",
    "Case Studies",
    "Blog",
    "Contact"
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Twitter, href: "#", label: "Twitter" }
  ];

  return (
    <footer className="bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(251,146,60,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(251,146,60,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {/* Main Footer Content */}
          <div className="py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand Column */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center shadow-lg">
                    <span className="text-xl font-bold">FM</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg">Fabulous Media</p>
                    <p className="text-xs text-gray-500">360° Marketing Agency</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Driving growth through intelligent marketing since 2008. We don't just deliver clicks — we deliver business results.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-white/5 hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 flex items-center justify-center transition-all duration-300 group"
                  >
                    <social.icon className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Services Column */}
            <motion.div variants={itemVariants}>
              <h4 className="font-bold text-lg mb-6">Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-gray-300 hover:text-orange-400 transition-colors duration-300 text-sm flex items-center gap-1 group"
                    >
                      {service}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Company Column */}
            <motion.div variants={itemVariants}>
              <h4 className="font-bold text-lg mb-6">Company</h4>
              <ul className="space-y-3">
                {company.map((item, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-gray-300 hover:text-orange-400 transition-colors duration-300 text-sm flex items-center gap-1 group"
                    >
                      {item}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Column */}
            <motion.div variants={itemVariants}>
              <h4 className="font-bold text-lg mb-6">Get In Touch</h4>
              <ul className="space-y-4">
                <li>
                  <a 
                    href="tel:+917654484444" 
                    className="flex items-start gap-3 text-gray-300 hover:text-orange-400 transition-colors duration-300 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-orange-500/20 flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                      <Phone className="w-4 h-4" />
                    </div>
                    <span className="text-sm">+91 76544 84444</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="mailto:hello@fabulousmedia.in" 
                    className="flex items-start gap-3 text-gray-300 hover:text-orange-400 transition-colors duration-300 group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-orange-500/20 flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="text-sm">hello@fabulousmedia.in</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-gray-300">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span className="text-sm">Gurgaon, India • Global Operations</span>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div 
            variants={itemVariants}
            className="py-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <p className="text-sm text-gray-500">
              © 2024 Fabulous Media. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-500 hover:text-gray-400 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-400 transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}