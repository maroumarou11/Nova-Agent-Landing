import WorkspaceSidebar from "./WorkspaceSidebar";
import ChatMain from "./ChatMain";
import AgentDetailsPanel from "./AgentDetailsPanel";

export default function WorkspaceLayout() {
  return (
    <div className="h-screen overflow-hidden flex flex-row w-full bg-background text-foreground">
      <WorkspaceSidebar />
      <ChatMain />
      <AgentDetailsPanel />
    </div>
  );
}
