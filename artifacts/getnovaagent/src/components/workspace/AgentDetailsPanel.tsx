import { Bot, Brain, Plug } from "lucide-react";
import { SiGoogle, SiOpenai, SiAnthropic, SiX } from "react-icons/si";
import { type Agent } from "@/lib/agentStore";

const MODEL_LABELS: Record<string, { label: string; Icon: React.ComponentType<{ className?: string }> }> = {
  gemini: { label: "Gemini", Icon: SiGoogle },
  openai: { label: "OpenAI", Icon: SiOpenai },
  claude: { label: "Claude", Icon: SiAnthropic },
  grok: { label: "Grok", Icon: SiX },
};

export default function AgentDetailsPanel({ agent }: { agent?: Agent | null }) {
  const modelConfig = agent?.aiModel ? MODEL_LABELS[agent.aiModel] : MODEL_LABELS.openai;
  const ModelIcon = modelConfig?.Icon || SiOpenai;
  return (
    <aside className="w-80 bg-[#0f0f17] border-l border-white/5 h-screen overflow-y-auto shrink-0 flex flex-col gap-6 px-5 py-6">
      <div>
        <h2 className="text-sm font-semibold text-white">Agent Details</h2>
        <p className="text-[11px] text-muted-foreground/50 mt-0.5">Configure and monitor your agent</p>
      </div>

      <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="text-white font-medium text-sm">{agent?.name || "AI Agent"}</div>
            <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1.5 text-[10px] font-medium w-max mt-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              {agent?.status === "ready" ? "Ready" : "Active"}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4 pt-4 border-t border-white/5">
          <div className="flex-1">
            <div className="text-xl font-bold text-white">0</div>
            <div className="text-[11px] text-muted-foreground/50">Conversations</div>
          </div>
          <div className="w-px h-8 bg-white/5" />
          <div className="flex-1">
            <div className="text-xl font-bold text-white">1</div>
            <div className="text-[11px] text-muted-foreground/50">Messages</div>
          </div>
        </div>
      </div>

      <div>
        <div className="text-[11px] uppercase tracking-widest text-muted-foreground/40 mb-3">
          Details
        </div>
        <div className="flex flex-col">
          <div className="flex justify-between items-start gap-2 py-2.5 border-b border-white/[0.04]">
            <span className="text-xs text-muted-foreground">Name</span>
            <span className="text-xs text-white text-right font-medium max-w-[60%] truncate">{agent?.name || "AI Agent"}</span>
          </div>
          <div className="flex justify-between items-start gap-2 py-2.5 border-b border-white/[0.04]">
            <span className="text-xs text-muted-foreground">Description</span>
            <span className="text-xs text-muted-foreground">{agent?.description || "—"}</span>
          </div>
          <div className="flex justify-between items-start gap-2 py-2.5 border-b border-white/[0.04]">
            <span className="text-xs text-muted-foreground">Model</span>
            <div className="flex items-center gap-1.5">
              <ModelIcon className="w-3 h-3 text-primary" />
              <span className="text-xs text-white">{modelConfig?.label || "OpenAI"}</span>
            </div>
          </div>
          <div className="flex justify-between items-start gap-2 py-2.5">
            <span className="text-xs text-muted-foreground">Status</span>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              <span className="text-xs text-emerald-400">{agent?.status === "ready" ? "Ready" : "Active"}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary/20 rounded-md flex items-center justify-center">
                <Brain className="w-3 h-3 text-primary" />
              </div>
              <span className="text-sm font-medium text-white">Memory</span>
            </div>
            <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded-full">
              Coming Soon
            </span>
          </div>
          <p className="text-xs text-muted-foreground/60 leading-relaxed">
            Agent memory lets your agent remember context across conversations.
          </p>
          <button disabled className="w-full mt-1 border border-white/5 bg-transparent text-muted-foreground/40 text-xs rounded-lg py-1.5 cursor-not-allowed">
            Enable Memory
          </button>
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary/20 rounded-md flex items-center justify-center">
                <Plug className="w-3 h-3 text-primary" />
              </div>
              <span className="text-sm font-medium text-white">Connected Tools</span>
            </div>
            <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded-full">
              Coming Soon
            </span>
          </div>
          <p className="text-xs text-muted-foreground/60 leading-relaxed">
            Connect your agent to external tools like Slack, email, CRM, and more.
          </p>
          <button disabled className="w-full mt-1 border border-white/5 bg-transparent text-muted-foreground/40 text-xs rounded-lg py-1.5 cursor-not-allowed">
            Connect Tools
          </button>
        </div>
      </div>
    </aside>
  );
}
