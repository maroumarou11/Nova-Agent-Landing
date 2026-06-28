import { useLocation } from "wouter";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAgents } from "@/hooks/useAgents";
import AgentCard from "./AgentCard";

export default function MyAgentsMain() {
  const [, setLocation] = useLocation();
  const { agents, remove, update } = useAgents();

  return (
    <main className="flex-1 overflow-y-auto bg-background p-8">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">My Agents</h1>
            <p className="text-sm text-muted-foreground">Manage and monitor all your AI agents.</p>
          </div>
          <Button 
            onClick={() => setLocation("/create-agent")} 
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid="button-new-agent"
          >
            Create New Agent
          </Button>
        </div>

        {agents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
            {agents.map((agent) => (
              <AgentCard 
                key={agent.id} 
                agent={agent} 
                onDelete={remove} 
                onUpdate={update} 
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center justify-center p-12 bg-white/[0.02] border border-white/5 rounded-2xl text-center">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">No agents yet.</h3>
            <p className="text-muted-foreground text-sm max-w-md mb-6">
              Create your first AI Agent to get started.
            </p>
            <Button 
              onClick={() => setLocation("/create-agent")}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Create New Agent
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}