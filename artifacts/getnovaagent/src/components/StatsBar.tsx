import { motion } from "framer-motion";

const stats = [
  { value: "10,000+", label: "Agents Built" },
  { value: "500+", label: "Teams" },
  { value: "99.9%", label: "Uptime" }
];

export default function StatsBar() {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.02]">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center py-6 md:py-0"
            >
              <div 
                className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-2 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                data-testid={`text-stat-value-${idx}`}
              >
                {stat.value}
              </div>
              <div 
                className="text-sm uppercase tracking-widest text-primary font-semibold"
                data-testid={`text-stat-label-${idx}`}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
