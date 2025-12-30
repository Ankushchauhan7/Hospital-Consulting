
import * as motion from "motion/react-client";
import { CheckCircle, ArrowRight } from "lucide-react";

const services = [
  'Client discovery and leadership assessment session.',
  'DPR support or review including bed mix and financial projections.',
  'Design and MEP review against key standards.',
  'Equipment & furniture planning and vendor evaluations.',
  'Project milestone tracking and site meeting support.',
  'Pre-commissioning checks and 90-day performance review. [file:4]',
];

export default function ServicesStrip() {
  return (
    <section id="services" className="py-16 md:py-24 bg-white/90 border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Complete engagement deliverables
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Single consulting framework spanning planning, design, procurement and commissioning.
          </p>
        </motion.div>

        {/* Services List */}
        <div className="grid gap-4 md:gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ x: 8, scale: 1.01 }}
              className="group flex items-start gap-4 p-6 md:p-8 rounded-xl border border-gray-100 bg-white hover:border-emerald-200 hover:shadow-md transition-all duration-300 hover:bg-emerald-50/50"
            >
              {/* Simple green check icon - Bisleri Green */}
              <motion.div
                className="flex-shrink-0 mt-1 h-7 w-7 md:h-8 md:w-8 rounded-lg bg-emerald-100 border-2 border-emerald-200 flex items-center justify-center shadow-md group-hover:bg-emerald-200 group-hover:border-emerald-300 transition-all duration-300"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, type: 'spring', stiffness: 400 }}
              >
                <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-emerald-600 font-bold" />
              </motion.div>
              
              <div className="min-w-0 flex-1">
                <p className="text-gray-800 leading-relaxed text-base md:text-lg group-hover:text-gray-900">
                  {service}
                </p>
                <motion.div
                  className="mt-3 flex items-center gap-2 text-sm text-emerald-600 font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300"
                  initial={{ x: 10 }}
                  whileHover={{ x: 20 }}
                >
                  Included <ArrowRight className="h-4 w-4" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
