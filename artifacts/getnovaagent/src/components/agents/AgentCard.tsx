import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Bot, HeadphonesIcon, TrendingUp, UserCheck, Sliders, Pencil, Trash2, X } from "lucide-react";
import { SiGoogle, SiOpenai, SiAnthropic, SiX } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { type Agent } from "@/lib/agentStore";

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "customer-support": HeadphonesIcon,
  "sales": TrendingUp,
  "personal-assistant": UserCheck,
  "custom": Sliders,
};

const TYPE_LABELS: Record<string, string> = {
  "customer-support": "Customer Support",
  "sales": "Sales",
  "personal-assistant": "Personal Assistant",
  "custom": "Custom",
};

const MODEL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "gemini": SiGoogle,
  "openai": SiOpenai,
  "claude": SiAnthropic,
  "grok": SiX,
};

const MODEL_LABELS: Record<string, string> = {
  "gemini": "Gemini",
  "openai": "OpenAI",
  "claude": "Claude",
  "grok": "Grok",
};

export default function AgentCard({ 
  agent, 
  onDelete, 
  onUpdate 
}: { 
  agent: Agent; 
  onDelete: (id: string) => void;
  onUpdate: (agent: Agent) => void;
}) {
  const [, setLocation] = useLocation();
  const [showEdit, setShowEdit] = useState(false);
  const [editState, setEditState] = useState({
    name: agent.name,
    description: agent.description,
    agentType: agent.agentType,
    aiModel: agent.aiModel,
  });

  const TypeIcon = TYPE_ICONS[agent.agentType] || Sliders;
  const ModelIcon = MODEL_ICONS[agent.aiModel] || SiOpenai;

  const handleSave = () => {
    onUpdate({
      ...agent,
      ...editState
    });
    setShowEdit(false);
  };

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 16 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.3 }}
        className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 flex flex-col gap-4 hover:border-white/10 hover:bg-white/[0.04] transition-all"
      >
        <div className="flex gap-3 items-start">
          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 flex flex-col">
            <h3 className="text-white font-semibold text-sm line-clamp-1">{agent.name}</h3>
            {agent.status === "ready" && (
              <div className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded-full w-max mt-0.5">
                Ready
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center gap-2">
            <span className="text-[11px] text-muted-foreground/60">Type</span>
            <div className="flex items-center gap-1.5">
              <TypeIcon className="w-3 h-3 text-primary" />
              <span className="text-xs text-white">{TYPE_LABELS[agent.agentType] || "Custom"}</span>
            </div>
          </div>
          <div className="flex justify-between items-center gap-2">
            <span className="text-[11px] text-muted-foreground/60">Model</span>
            <div className="flex items-center gap-1.5">
              <ModelIcon className="w-3 h-3 text-primary" />
              <span className="text-xs text-white">{MODEL_LABELS[agent.aiModel] || "OpenAI"}</span>
            </div>
          </div>
          <div className="flex justify-between items-center gap-2">
            <span className="text-[11px] text-muted-foreground/60">Created</span>
            <span className="text-xs text-muted-foreground">
              {new Date(agent.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </span>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-3 flex items-center gap-2 mt-auto">
          <button 
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 text-xs h-8 rounded-lg font-medium transition-colors"
            onClick={() => setLocation(`/workspace/${agent.id}`)}
            data-testid={`button-open-agent-${agent.id}`}
          >
            Open
          </button>
          <Button 
            variant="ghost" 
            className="w-8 h-8 p-0 rounded-lg border border-white/5 hover:bg-white/5 hover:border-white/10 text-muted-foreground"
            onClick={() => setShowEdit(true)}
            data-testid={`button-edit-agent-${agent.id}`}
          >
            <Pencil className="w-3.5 h-3.5" />
          </Button>
          <Button 
            variant="ghost" 
            className="w-8 h-8 p-0 rounded-lg border border-red-500/10 hover:bg-red-500/10 hover:border-red-500/30 text-red-400/60 hover:text-red-400"
            onClick={() => onDelete(agent.id)}
            data-testid={`button-delete-agent-${agent.id}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showEdit && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0f0f17] border border-white/10 rounded-2xl w-full max-w-md mx-4 flex flex-col gap-5 overflow-hidden flex-shrink-0 max-h-[90vh]"
            >
              <div className="p-6 overflow-y-auto flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">Edit Agent</h2>
                  <button 
                    onClick={() => setShowEdit(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-white hover:bg-white/5"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Agent Name</label>
                    <input
                      type="text"
                      value={editState.name}
                      onChange={(e) => setEditState({ ...editState, name: e.target.value })}
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Description</label>
                    <textarea
                      rows={3}
                      value={editState.description}
                      onChange={(e) => setEditState({ ...editState, description: e.target.value })}
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 w-full resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Agent Type</label>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(TYPE_LABELS).map(([key, label]) => (
                        <div 
                          key={key}
                          onClick={() => setEditState({ ...editState, agentType: key })}
                          className={`text-xs rounded-lg px-3 py-1.5 border cursor-pointer transition-colors ${
                            editState.agentType === key 
                              ? "border-primary bg-primary/10 text-primary" 
                              : "border-white/10 bg-white/5 text-muted-foreground hover:border-white/20"
                          }`}
                        >
                          {label}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">AI Model</label>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(MODEL_LABELS).map(([key, label]) => (
                        <div 
                          key={key}
                          onClick={() => setEditState({ ...editState, aiModel: key })}
                          className={`text-xs rounded-lg px-3 py-1.5 border cursor-pointer transition-colors ${
                            editState.aiModel === key 
                              ? "border-primary bg-primary/10 text-primary" 
                              : "border-white/10 bg-white/5 text-muted-foreground hover:border-white/20"
                          }`}
                        >
                          {label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-2">
                  <Button 
                    variant="ghost" 
                    onClick={() => setShowEdit(false)}
                    className="flex-1 text-muted-foreground hover:text-white"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSave}
                    className="flex-1 bg-primary text-primary-foreground"
                    data-testid="button-save-edit"
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}