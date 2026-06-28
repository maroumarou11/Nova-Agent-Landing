import { motion } from "framer-motion";
import { Blocks, Zap, Activity, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Blocks,
    title: "No-Code Builder",
    description: "Drag-and-drop agent creation. No programming required. Build complex workflows visually."
  },
  {
    icon: Zap,
    title: "Smart Integrations",
    description: "Connect to Slack, email, CRM, and 100+ tools instantly. Your agents live where you work."
  },
  {
    icon: Activity,
    title: "Real-Time Monitoring",
    description: "Watch your agents work and intervene at any time. Full transparency into every action."
  },
  {
    icon: Rocket,
    title: "Instant Deployment",
    description: "Go from idea to running agent in under 5 minutes. Scale infinitely without infrastructure."
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4"
            data-testid="text-features-title"
          >
            Everything you need to launch your AI team
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Powerful primitives designed for operators, not engineers.
          </motion.p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {features.map((feature, idx) => (
            <motion.div key={idx} variants={item}>
              <Card className="bg-card/50 border-white/5 hover:border-primary/50 transition-colors duration-300 group overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <CardContent className="p-8">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3" data-testid={`text-feature-title-${idx}`}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-feature-desc-${idx}`}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
