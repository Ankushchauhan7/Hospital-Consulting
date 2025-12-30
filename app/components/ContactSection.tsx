
import * as motion from "motion/react-client";
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-gradient-to-b from-slate-950 to-slate-900/50 relative overflow-hidden">
      {/* Animated background particles - Bisleri Green */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-emerald-400 opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 2}s`,
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24"
        >
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-slate-200 via-emerald-400 to-slate-200 bg-clip-text text-transparent">
                Share your project
              </h2>
              <p className="text-xl text-slate-400">
                No-obligation 30-minute consultation for your hospital project. [file:4]
              </p>
            </div>

            <form className="grid gap-6">
              {[
                { id: 'name', label: 'Full name', type: 'text' },
                { id: 'email', label: 'Email', type: 'email' },
                { id: 'phone', label: 'Phone/WhatsApp', type: 'tel' },
              ].map((field) => (
                <motion.div
                  key={field.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="group"
                >
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type}
                    className="w-full rounded-xl border border-slate-700/50 bg-slate-900/50 px-5 py-4 text-lg backdrop-blur-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 transition-all duration-300 group-hover:border-slate-600"
                  />
                </motion.div>
              ))}

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="group"
                >
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    City & state
                  </label>
                  <input
                    id="city"
                    className="w-full rounded-xl border border-slate-700/50 bg-slate-900/50 px-5 py-4 text-lg backdrop-blur-sm focus:border-emerald-400 focus:outline-none transition-all duration-300"
                  />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 }}
                  className="group"
                >
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Planned beds
                  </label>
                  <select className="w-full rounded-xl border border-slate-700/50 bg-slate-900/50 px-5 py-4 text-lg backdrop-blur-sm focus:border-emerald-400 focus:outline-none transition-all duration-300">
                    <option>25 beds</option>
                    <option>50 beds</option>
                    <option>100 beds</option>
                    <option>200 beds</option>
                  </select>
                </motion.div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(16, 185, 129, 0.3)' }}
                whileTap={{ scale: 0.98 }}
                className="group mt-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-emerald-500 px-8 py-6 text-xl font-bold text-black shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300"
              >
                Send message
                <motion.span
                  className="ml-2 inline-block"
                  initial={{ x: 0 }}
                  whileHover={{ x: 8 }}
                >
                  →
                </motion.span>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact info + AI section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-8 lg:pl-12"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6 text-slate-100">
                Direct contact
              </h3>
              <div className="space-y-6">
                {[
                  { icon: Phone, label: 'Phone/WhatsApp', value: '+91-XXXXXXXXXX' },
                  { icon: Mail, label: 'Email', value: 'hello@thpc.in' },
                  { icon: MapPin, label: 'Serving', value: 'Tier 2-3 cities, India' },
                ].map((contact, i) => (
                  <motion.div
                    key={contact.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="group flex cursor-pointer items-center gap-4 p-4 rounded-xl hover:bg-slate-900/50 transition-all duration-300"
                  >
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-slate-800 to-slate-700 flex items-center justify-center group-hover:bg-emerald-400/20 group-hover:text-emerald-400 transition-all">
                      <contact.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-400 group-hover:text-slate-300">{contact.label}</p>
                      <p className="text-lg font-bold text-slate-200">{contact.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* AI Section - Bisleri Green */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 rounded-2xl border border-slate-800/50 bg-gradient-to-b from-slate-900/60 to-slate-900/20 p-8 backdrop-blur-xl hover:border-emerald-400/40 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500"
            >
              <h4 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                AI & Digital Layer
              </h4>
              <p className="text-slate-300 leading-relaxed">
                Optional AI use-cases for OPD scheduling, inventory alerts and dashboards once core systems stabilize. [file:4]
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
