"use client";
import { useInView } from "motion/react";
import * as motion from "motion/react-client";
import { useRef } from "react";

const items = [
  {
    tag: 'Method',
    title: 'THPC 4-phase playbook',
    body: 'A documented roadmap from discovery and DPR to post-launch growth for hospital projects.',
  },
  {
    tag: 'Templates',
    title: '15 ready-to-use Excel tools',
    body: 'Governance, design control, procurement and commissioning templates with sample data.',
  },
  {
    tag: 'Optional layer',
    title: 'AI & digital adoption',
    body: 'Size-sensitive use-cases for OPD scheduling, inventory alerts and simple dashboards. [file:4]',
  },
];

export default function TrendingStrip() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="border-t border-b border-slate-800/50 bg-gradient-to-r from-slate-950/80 via-slate-950 to-slate-900/80 backdrop-blur-xl relative overflow-hidden">
      {/* Animated background wave - Bisleri Green */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-emerald-400/25 to-transparent" />
        <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-emerald-400/5 blur-3xl animate-pulse" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 relative z-10">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8 text-lg font-bold text-center text-slate-200 bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent"
        >
          Trending for hospital promoters
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: {
                  delay: 0.2 + index * 0.1,
                  duration: 0.6,
                  ease: 'easeOut'
                }
              } : {}}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                boxShadow: '0 20px 40px rgba(16, 185, 129, 0.15)'
              }}
              className="group relative bg-white/80 rounded-2xl border border-gray-200 p-8 backdrop-blur-xl hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-100/50 transition-all duration-500 overflow-hidden h-full shadow-lg"
            >
              {/* Simple green tag - NO GRADIENT */}
              <motion.span 
                className="inline-flex w-max text-black rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wide border-2 border-emerald-100 mb-4 group-hover:bg-emerald-100 group-hover:border-emerald-200 transition-all duration-300"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 400 }}
                whileHover={{ scale: 1.05 }}
              >
                {item.tag}
              </motion.span>
              
              <motion.h3 
                className="text-lg font-bold text-gray-900 mb-4 group-hover:text-emerald-500"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {item.title}
              </motion.h3>
              
              <p className="flex-1 text-sm text-gray-700 leading-relaxed group-hover:text-gray-900">
                {item.body}
              </p>
              
              <motion.div
                className="mt-auto pt-4 border-t border-gray-200"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <span className="inline-flex items-center gap-2 text-xs text-emerald-500 font-medium group-hover:translate-x-2 transition-transform">
                  Learn more →
                </span>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
