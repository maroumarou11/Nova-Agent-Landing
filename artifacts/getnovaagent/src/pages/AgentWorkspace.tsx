import { useParams } from "wouter";
import { getAgents } from "@/lib/agentStore";
import WorkspaceLayout from "@/components/workspace/WorkspaceLayout";

export default function AgentWorkspace() {
  const params = useParams<{ id: string }>();
  const agents = getAgents();
  const agent = agents.find(a => a.id === params.id) ?? null;
  return <WorkspaceLayout agent={agent} />;
}
