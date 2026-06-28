import { Link, useLocation } from "wouter";
import { LayoutDashboard, Bot, Settings } from "lucide-react";

export default function Sidebar() {
  const [location] = useLocation();
  return (
    <aside className="w-64 bg-[#0f0f17] border-r border-white/5 h-screen flex flex-col shrink-0">
      <div className="p-6 pb-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
          <span className="text-lg font-bold tracking-tight text-white" data-testid="text-logo">
            GetNovaAgent
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1">
        <Link 
          href="/dashboard" 
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors border-l-2 ${location === "/dashboard" ? "bg-primary/10 text-primary border-primary" : "text-muted-foreground hover:bg-white/5 hover:text-white border-transparent"}`}
          data-testid="link-sidebar-dashboard"
        >
          <LayoutDashboard className="w-5 h-5" />
          Dashboard
        </Link>
        <Link 
          href="/agents" 
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors border-l-2 ${location === "/agents" ? "bg-primary/10 text-primary border-primary" : "text-muted-foreground hover:bg-white/5 hover:text-white border-transparent"}`}
          data-testid="link-sidebar-agents"
        >
          <Bot className="w-5 h-5" />
          My Agents
        </Link>
        <Link 
          href="/settings" 
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors border-l-2 ${location === "/settings" ? "bg-primary/10 text-primary border-primary" : "text-muted-foreground hover:bg-white/5 hover:text-white border-transparent"}`}
          data-testid="link-sidebar-settings"
        >
          <Settings className="w-5 h-5" />
          Settings
        </Link>
      </nav>

      <div className="mt-auto p-4 border-t border-white/5">
        <p className="text-xs text-muted-foreground/50">v0.1.0 beta</p>
      </div>
    </aside>
  );
}