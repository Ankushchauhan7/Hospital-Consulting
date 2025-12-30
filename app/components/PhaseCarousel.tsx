"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as motion from "motion/react-client"; // ✅ Fixed import

gsap.registerPlugin(ScrollTrigger);

const phases = [
  {
    id: 1,
    title: "Phase 1 – Discovery & DPR",
    points: [
      "Client discovery with 17-parameter leadership and success assessment.",
      "Service mix, bed planning and catchment analysis.",
      "Bankable DPR structure with 5-year projections and early approvals mapping. [file:4]",
    ],
  },
  {
    id: 2,
    title: "Phase 2 – Design, MEP & Compliance Control",
    points: [
      "Bed and functional distribution with floor-wise layouts.",
      "Design and MEP review checklist aligned to IPHS, CEA and fire norms.",
      "Drawing coordination log tracking revisions and sign-offs. [file:4]",
    ],
  },
  {
    id: 3,
    title: "Phase 3 – Procurement & Project Execution",
    points: [
      "Room-wise equipment and furniture matrix with budgets.",
      "Techno-commercial comparison for key packages.",
      "Procurement control log and milestone chart from RFQ to commissioning. [file:4]",
    ],
  },
  {
    id: 4,
    title: "Phase 4 – Commissioning, Performance & Growth",
    points: [
      "Department pre-commissioning checklists for infra, equipment and staffing.",
      "Shake-down issue log for the first 1–3 months.",
      "90-day review plus 3-year marketing and capability roadmap. [file:4]",
    ],
  },
];

export default function PhaseCarousel() {
  const containerRef = useRef(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;

    cards.forEach((card, index) => {
      if (card) {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 100,
            rotationX: -15,
            scale: 0.8,
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            scale: 1,
            duration: 1,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Parallax hover effect
        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            scale: 1.05,
            rotateY: 5,
            rotateX: -5,
            z: 20,
            duration: 0.3,
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            scale: 1,
            rotateY: 0,
            rotateX: 0,
            z: 0,
            duration: 0.3,
          });
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      id="phases"
      className="border-t border-b border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900 py-24 relative overflow-hidden"
    >
      {/* Floating particles - Bisleri Green */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute h-2 w-2 rounded-full bg-emerald-400 opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${
                4 + Math.random() * 4
              }s ease-in-out infinite ${Math.random() * 2}s`,
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 flex flex-col gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left"
        >
          <div>
            <h2 className="bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-2xl font-bold text-transparent md:text-3xl">
              THPC 4-Phase Playbook
            </h2>
            <p className="text-slate-400 mt-2 max-w-md">
              Clear roadmap from first meeting to 90-day post-launch review.
              [file:4]
            </p>
          </div>
          <motion.p
            className="text-xs uppercase tracking-[0.3em] text-slate-500"
            whileHover={{ scale: 1.05 }}
          >
            DISCOVERY • DESIGN • EXECUTION • GROWTH
          </motion.p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-4" ref={containerRef}>
          {phases.map((phase, index) => (
            <motion.div
              key={phase.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="group relative rounded-2xl border border-slate-800/50 bg-gradient-to-b from-slate-900/50 to-slate-900/20 p-8 backdrop-blur-xl hover:border-emerald-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/20 overflow-hidden"
              whileHover={{
                y: -10,
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(16, 185, 129, 0.25)",
              }}
            >
              {/* Glow effect - Bisleri Green */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 text-black font-bold text-sm shadow-2xl shadow-emerald-500/50 group-hover:rotate-180 transition-transform duration-700">
                  Phase {phase.id}
                </div>
                <h3 className="mb-4 text-xl font-bold text-slate-100 group-hover:text-emerald-400">
                  {phase.title}
                </h3>
                <ul className="space-y-3 text-sm text-slate-300">
                  {phase.points.map((point, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="mt-1 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
