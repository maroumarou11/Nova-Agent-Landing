import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 rounded-[100%] blur-[100px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card/40 border border-white/10 backdrop-blur-md rounded-3xl p-10 sm:p-16 text-center max-w-4xl mx-auto shadow-2xl"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6" data-testid="text-cta-headline">
            Ready to hire your first AI?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Join thousands of teams scaling their operations with autonomous AI agents. No credit card required.
          </p>
          <Button 
            size="lg" 
            className="h-14 px-10 bg-white text-black hover:bg-white/90 text-base font-bold transition-all rounded-xl hover:scale-105 active:scale-95"
            data-testid="button-cta-start"
          >
            Start Building Free <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
