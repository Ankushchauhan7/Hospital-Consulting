"use client";
import * as motion from "motion/react-client";
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudies() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    gsap.fromTo(container.children, 
      { 
        opacity: 0, 
        y: 60, 
        scale: 0.9 
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section id="case-studies" className="py-32 bg-gradient-to-b from-slate-950 to-slate-900/50 border-t border-slate-800/50 relative overflow-hidden">
      {/* Animated background - Bisleri Green */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#10B981_0%,_transparent_50%)] opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#059669_0%,_transparent_50%)] opacity-10" />
      </div>

      <div className="mx-auto max-w-7xl px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-4 text-slate-200"
        >
          Featured case study
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-center text-slate-400 mb-20 max-w-2xl mx-auto"
        >
          25-bed orthopedic–paediatrics hospital using THPC methodology. [file:4]
        </motion.p>

        <div ref={containerRef} className="grid gap-12 lg:grid-cols-2">
          {/* Case description */}
          <motion.article className="space-y-6 text-slate-300 lg:pr-12">
            <div className="relative inline-block">
              <h3 className="text-2xl font-bold text-slate-100 mb-6 bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">
                Faster stable operations
              </h3>
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400/20 to-emerald-500/20 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000" />
            </div>
            
            <p className="text-lg leading-relaxed">
              THPC templates controlled design revisions, procurement decisions and pre-commissioning issues, accelerating path to stable operations. [file:4]
            </p>
            
            <ul className="space-y-3 text-sm">
              {[
                'Bed and functional distribution aligned to IPHS guidance.',
                'Centralized procurement control log and comparison sheets.',
                '90-day review linked to occupancy and key financial metrics. [file:4]'
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-2 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.article>

          {/* Deliverables table - Bisleri Green */}
          <div className="rounded-3xl border border-slate-800/50 bg-gradient-to-b from-slate-900/70 to-slate-900/30 p-10 backdrop-blur-xl hover:shadow-2xl hover:shadow-emerald-500/20 group hover:border-emerald-400/40 transition-all duration-500">
            <h4 className="text-xl font-bold text-slate-100 mb-8 flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              THPC deliverables by phase
            </h4>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700/50">
                    <th className="py-4 text-left font-semibold text-slate-300">Phase</th>
                    <th className="py-4 text-left font-semibold text-slate-300">Key Templates</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { phase: 'Discovery & DPR', templates: 'Discovery assessment, standards map, DPR outline [file:4]' },
                    { phase: 'Design & MEP', templates: 'Bed distribution, MEP checklist, drawing log [file:4]' },
                    { phase: 'Procurement', templates: 'Equipment matrix, techno-commercial sheets, milestone chart [file:4]' },
                    { phase: 'Commissioning', templates: 'Pre-commissioning checklist, 90-day review, growth roadmap [file:4]' },
                  ].map((row, i) => (
                    <motion.tr
                      key={row.phase}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="border-b border-slate-800/50 hover:bg-slate-800/30 group/item"
                    >
                      <td className="py-6 font-medium text-slate-200 group-hover/item:text-emerald-400">
                        {row.phase}
                      </td>
                      <td className="py-6 text-slate-400">{row.templates}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
