import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Plus, Bot } from "lucide-react";
import { useLocation } from "wouter";

export default function DashboardMain() {
  const [, setLocation] = useLocation();

  return (
    <main className="flex-1 overflow-y-auto bg-background p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Welcome back</h1>
          <p className="text-sm text-muted-foreground">Here is what is happening with your agents today.</p>
        </div>
        <Button 
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          data-testid="button-create-agent"
          onClick={() => setLocation('/create-agent')}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create New Agent
        </Button>
      </div>

      <div className="min-h-[400px] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.4 }}
          className="w-full max-w-md p-8 border border-white/5 bg-white/[0.02] rounded-2xl flex flex-col items-center text-center relative overflow-hidden"
        >
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl scale-150" />
            <Bot className="w-16 h-16 text-primary/40 relative z-10" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">No agents yet.</h2>
          <p className="text-sm text-muted-foreground mb-6">Create your first AI Agent to get started.</p>
          <Button 
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid="button-create-agent-empty"
            onClick={() => setLocation('/create-agent')}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create New Agent
          </Button>
        </motion.div>
      </div>
    </main>
  );
}