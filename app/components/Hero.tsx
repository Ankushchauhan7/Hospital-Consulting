
import * as motion from "motion/react-client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pt-24">

      {/* Background glow effects - Bisleri Green */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-52 w-52 rounded-full bg-emerald-600/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-2xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center space-y-8">
        {/* Small Tag - Bisleri Green */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-xs tracking-[0.3em] font-semibold text-emerald-400">
            TURNKEY HOSPITAL PROJECT CONSULTING
          </span>
        </motion.div>

        {/* Main Heading - Bisleri Green Gradient */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-white"
        >
          From concept to{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-400 bg-clip-text text-transparent">
            commissioned hospital
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg md:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed"
        >
          Structured THPC playbook with 15+ Excel templates for 20–200 bed hospitals.
        </motion.p>

        {/* CTA Buttons - Bisleri Green */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center pt-2"
        >
          <button className="rounded-xl bg-gradient-to-r from-emerald-400 to-emerald-500 px-10 py-4 text-black font-bold shadow-xl hover:scale-105 transition">
            Book 30-min Call
          </button>

          <button className="rounded-xl border border-slate-500 px-10 py-4 text-white font-bold hover:border-emerald-400 hover:bg-slate-800 transition">
            THPC Playbook
          </button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 text-slate-300 text-sm"
        >
          <div className="space-y-1">
            <h4 className="text-base font-semibold text-white">Turnkey support</h4>
            <p>Concept → 90 days post-launch</p>
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-semibold text-white">Standards-based</h4>
            <p>CEA, IPHS, NABH</p>
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-semibold text-white">Tools-driven</h4>
            <p>15+ Excel templates</p>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
