
import * as motion from "motion/react-client";
import Link from "next/link";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-lg"
    >
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Description - Bisleri Green */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 lg:col-span-2"
          >
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 shadow-xl flex items-center justify-center flex-shrink-0">
                <span className="text-lg font-bold text-white tracking-tight">
                  THPC
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent truncate">
                  THPC Consulting
                </h3>
                <p className="text-sm text-gray-600 font-medium">
                  Turnkey Hospital Projects
                </p>
              </div>
            </div>

            <p className="text-base text-gray-700 leading-relaxed max-w-lg">
              From concept to commissioning: structured 4-phase THPC playbook
              with 15+ Excel templates for 20-200 bed hospitals.
            </p>

            {/* Social/Contact Icons - Bisleri Green */}
            <div className="flex gap-3 pt-2">
              <a
                href="tel:+91XXXXXXXXXX"
                className="group p-3 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-100 hover:border-emerald-200 transition-all duration-300 flex-shrink-0"
              >
                <Phone className="h-5 w-5 text-gray-700 group-hover:text-emerald-600" />
              </a>
              <a
                href="mailto:hello@thpc.in"
                className="group p-3 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-100 hover:border-emerald-200 transition-all duration-300 flex-shrink-0"
              >
                <Mail className="h-5 w-5 text-gray-700 group-hover:text-emerald-600" />
              </a>
              <a
                href="#"
                className="group p-3 rounded-xl bg-gray-50 hover:bg-emerald-50 border border-gray-100 hover:border-emerald-200 transition-all duration-300 flex-shrink-0"
              >
                <MapPin className="h-5 w-5 text-gray-700 group-hover:text-emerald-600" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links - Bisleri Green */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <h4 className="text-lg font-semibold text-gray-900 tracking-tight">
              Quick Links
            </h4>
            <div className="space-y-3">
              {[
                { href: "#phases", label: "THPC Playbook" },
                { href: "#services", label: "Services" },
                { href: "#case-studies", label: "Case Studies" },
                { href: "#ai", label: "AI & Digital" },
                { href: "#contact", label: "Contact" },
              ].map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-2 text-base text-gray-700 hover:text-emerald-600 font-medium transition-all duration-300 hover:underline line-clamp-1"
                  whileHover={{ x: 8 }}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all ml-auto flex-shrink-0" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Newsletter Signup - Bisleri Green */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6 pt-4 lg:pt-0"
          >
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3 tracking-tight">
                Stay Updated
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                Hospital project insights and THPC updates delivered monthly.
              </p>
            </div>

            {/* FIXED Newsletter Form */}
            <div className="w-full max-w-md space-y-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-sm placeholder-gray-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20 shadow-sm hover:shadow-md transition-all duration-300 min-w-0"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-xl font-semibold text-black shadow-lg hover:shadow-xl hover:shadow-emerald-500/25 transition-all duration-300 whitespace-nowrap flex-shrink-0 text-sm"
                >
                  Subscribe →
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6 text-center md:text-left text-sm">
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm text-gray-600 font-medium order-2 md:order-1"
            >
              &copy; 2025 Rajendra – Turnkey Hospital Project Consulting. All
              rights reserved.
            </motion.p>

            {/* Legal Links */}
            <div className="flex flex-wrap gap-4 sm:gap-6 justify-center md:justify-end order-1 md:order-2">
              <motion.a
                href="/privacy"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors px-2 py-1 rounded hover:bg-gray-100"
                whileHover={{ scale: 1.05 }}
              >
                Privacy
              </motion.a>
              <motion.a
                href="/terms"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors px-2 py-1 rounded hover:bg-gray-100"
                whileHover={{ scale: 1.05 }}
              >
                Terms
              </motion.a>
              <motion.a
                href="/cookies"
                className="text-gray-600 hover:text-gray-900 font-medium transition-colors px-2 py-1 rounded hover:bg-gray-100"
                whileHover={{ scale: 1.05 }}
              >
                Cookies
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
