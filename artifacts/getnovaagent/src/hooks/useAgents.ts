import { useState, useCallback } from "react";
import { getAgents, saveAgent, deleteAgent, type Agent } from "@/lib/agentStore";

export function useAgents() {
  const [agents, setAgents] = useState<Agent[]>(getAgents);

  const refresh = useCallback(() => setAgents(getAgents()), []);

  const create = useCallback((agent: Agent) => {
    saveAgent(agent);
    setAgents(getAgents());
  }, []);

  const update = useCallback((agent: Agent) => {
    saveAgent(agent);
    setAgents(getAgents());
  }, []);

  const remove = useCallback((id: string) => {
    deleteAgent(id);
    setAgents(getAgents());
  }, []);

  return { agents, refresh, create, update, remove };
}