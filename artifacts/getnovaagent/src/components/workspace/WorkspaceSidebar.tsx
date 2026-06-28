import { Link } from "wouter";
import { MessageSquare, Bot, Settings } from "lucide-react";

export default function WorkspaceSidebar({ agentName = "My Agent" }: { agentName?: string }) {
  return (
    <aside className="w-64 bg-[#0f0f17] border-r border-white/5 flex flex-col shrink-0 h-screen">
      <div className="p-5 pb-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
          <span className="text-lg font-bold tracking-tight text-white" data-testid="text-logo">
            GetNovaAgent
          </span>
        </Link>
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        <div className="text-[11px] uppercase tracking-widest text-muted-foreground/40 px-3 mb-2 mt-4">
          Chat History
        </div>
        <div className="flex-1 overflow-y-auto px-2 space-y-1">
          <div className="rounded-lg px-3 py-2.5 bg-white/5 border-l-2 border-primary cursor-pointer transition-colors" data-testid="chat-history-item-1">
            <div className="flex items-center gap-2 mb-1">
              <MessageSquare className="w-4 h-4 text-muted-foreground/50 shrink-0" />
              <span className="text-sm text-white font-medium truncate">Support Hero Setup</span>
            </div>
            <div className="text-xs text-muted-foreground/50 pl-6">2 hours ago</div>
          </div>
          
          <div className="rounded-lg px-3 py-2.5 hover:bg-white/5 cursor-pointer transition-colors border-l-2 border-transparent" data-testid="chat-history-item-2">
            <div className="flex items-center gap-2 mb-1">
              <MessageSquare className="w-4 h-4 text-muted-foreground/50 shrink-0" />
              <span className="text-sm text-white font-medium truncate">Sales Outreach Bot</span>
            </div>
            <div className="text-xs text-muted-foreground/50 pl-6">Yesterday</div>
          </div>

          <div className="rounded-lg px-3 py-2.5 hover:bg-white/5 cursor-pointer transition-colors border-l-2 border-transparent" data-testid="chat-history-item-3">
            <div className="flex items-center gap-2 mb-1">
              <MessageSquare className="w-4 h-4 text-muted-foreground/50 shrink-0" />
              <span className="text-sm text-white font-medium truncate">Data Analyst</span>
            </div>
            <div className="text-xs text-muted-foreground/50 pl-6">3 days ago</div>
          </div>
        </div>
      </div>

      <div className="mt-auto px-2 mb-2">
        <div className="text-[11px] uppercase tracking-widest text-muted-foreground/40 px-3 mb-2">
          Agent
        </div>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-white font-medium transition-colors cursor-pointer" data-testid="sidebar-link-agent">
          <Bot className="w-4 h-4" />
          <span className="text-sm">{agentName}</span>
        </div>
      </div>

      <div className="border-t border-white/5 p-3">
        <div className="text-[11px] uppercase tracking-widest text-muted-foreground/40 px-3 mb-2">
          Settings
        </div>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-white font-medium transition-colors cursor-pointer mb-2" data-testid="sidebar-link-settings">
          <Settings className="w-4 h-4" />
          <span className="text-sm">Settings</span>
        </div>
        <div className="px-3">
          <p className="text-xs text-muted-foreground/40">v0.1.0 beta</p>
        </div>
      </div>
    </aside>
  );
}
