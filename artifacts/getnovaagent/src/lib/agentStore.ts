export type Agent = {
  id: string;
  name: string;
  description: string;
  agentType: string;   // "customer-support" | "sales" | "personal-assistant" | "custom"
  aiModel: string;     // "gemini" | "openai" | "claude" | "grok"
  createdAt: string;   // ISO date string
  status: "ready";
};

const KEY = "nova_agents";

export function getAgents(): Agent[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}

export function saveAgent(agent: Agent): void {
  const agents = getAgents();
  const idx = agents.findIndex(a => a.id === agent.id);
  if (idx >= 0) agents[idx] = agent;
  else agents.push(agent);
  localStorage.setItem(KEY, JSON.stringify(agents));
}

export function deleteAgent(id: string): void {
  const agents = getAgents().filter(a => a.id !== id);
  localStorage.setItem(KEY, JSON.stringify(agents));
}