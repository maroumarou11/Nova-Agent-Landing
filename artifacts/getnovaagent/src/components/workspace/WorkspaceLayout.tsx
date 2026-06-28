import { type Agent } from "@/lib/agentStore";
import WorkspaceSidebar from "./WorkspaceSidebar";
import ChatMain from "./ChatMain";
import AgentDetailsPanel from "./AgentDetailsPanel";

export default function WorkspaceLayout({ agent }: { agent?: Agent | null }) {
  return (
    <div className="h-screen overflow-hidden flex flex-row w-full bg-background text-foreground">
      <WorkspaceSidebar agentName={agent?.name || "My Agent"} />
      <ChatMain agent={agent ?? null} />
      <AgentDetailsPanel agent={agent ?? null} />
    </div>
  );
}
