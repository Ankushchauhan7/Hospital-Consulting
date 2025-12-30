
import * as motion from "motion/react-client";
import { Mail, ArrowRight } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 py-12">
      {/* Animated background - Bisleri Green */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#10B981_0%,_transparent_70%)] opacity-40 blur-xl" />
        <div className="absolute -inset-2 bg-gradient-to-r from-emerald-400/20 to-transparent animate-shimmer" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-black relative z-10 md:flex-row md:justify-between md:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <motion.h2 
            className="text-2xl font-bold mb-3"
            whileHover={{ scale: 1.02 }}
          >
            THPC insights direct to inbox
          </motion.h2>
          <p className="text-lg opacity-90">
            Hospital planning, design and commissioning updates.
          </p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex w-full max-w-md gap-3"
        >
          <div className="relative flex-1">
            <input
              type="email"
              required
              placeholder="Work email"
              className="h-14 w-full rounded-2xl border-2 border-black/10 px-5 text-lg placeholder:text-black/50 focus:border-emerald-300 focus:outline-none transition-all duration-300"
            />
            <motion.div
              className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl opacity-50"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
            >
              <Mail />
            </motion.div>
          </div>
          
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)' 
            }}
            whileTap={{ scale: 0.98 }}
            className="group flex h-14 items-center gap-3 whitespace-nowrap rounded-2xl bg-black px-8 font-bold text-emerald-400 shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300"
          >
            <span>Subscribe</span>
            <motion.div
              className="h-6 w-6 rounded-full bg-emerald-500 group-hover:scale-110 transition-all"
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <ArrowRight className="h-6 w-6 text-black -m-1" />
            </motion.div>
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
