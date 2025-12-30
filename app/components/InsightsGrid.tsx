"use client";
import * as motion from "motion/react-client";

const insights = [
  {
    title: "Why hospital projects slip on time, cost and compliance",
    body: "Missing planning controls lead to drawing rework, budget overruns and delayed approvals. THPC tackles these from day one. [file:4]",
  },
  {
    title: "Who THPC is designed for",
    body: "Promoters, doctors and investors planning 20–200 bed hospitals, especially in Tier 2–3 cities. [file:4]",
  },
  {
    title: "What Rajendra delivers",
    body: "End-to-end turnkey consulting from concept to 90 days post-launch with a standards-aligned, template-driven approach. [file:4]",
  },
];

export default function InsightsGrid() {
  return (
    <section
      id="insights"
      className="py-16 md:py-24 bg-white/90 border-t border-gray-100"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header - Simple & Clean */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Latest thinking
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Insights from real hospital projects and THPC methodology. [file:4]
          </p>
        </motion.div>

        {/* Simple 3-column grid */}
        <div className="grid gap-6 md:gap-8 md:grid-cols-3">
          {insights.map((insight, index) => (
            <motion.article
              key={insight.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group bg-white rounded-xl border border-gray-100 p-6 md:p-8 hover:border-emerald-300 hover:shadow-lg transition-all duration-300 h-full"
            >
              {/* Simple green icon - Bisleri Green */}
              <div className="w-14 h-14 mb-6 rounded-xl bg-emerald-50 border-2 border-emerald-100 flex items-center justify-center mx-auto group-hover:bg-emerald-100 transition-all duration-300">
                <span className="text-xl font-bold text-emerald-500">●</span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 text-center leading-tight group-hover:text-emerald-600">
                {insight.title}
              </h3>

              <p className="text-gray-700 text-center text-base leading-relaxed flex-1">
                {insight.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
