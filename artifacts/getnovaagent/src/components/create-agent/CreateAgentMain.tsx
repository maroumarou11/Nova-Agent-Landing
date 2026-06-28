import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Check, HeadphonesIcon, TrendingUp, UserCheck, Sliders, Sparkles } from "lucide-react";
import { saveAgent } from "@/lib/agentStore";
import { SiGoogle, SiOpenai, SiAnthropic, SiX } from "react-icons/si";
import { Button } from "@/components/ui/button";

const STEPS = [
  { num: 1, label: "Agent Info" },
  { num: 2, label: "Agent Type" },
  { num: 3, label: "AI Model" },
  { num: 4, label: "Review" },
];

const AGENT_TYPES = [
  {
    id: "customer-support",
    title: "Customer Support",
    icon: HeadphonesIcon,
    description: "Handle inquiries, resolve issues, and delight customers 24/7.",
    testid: "card-type-customer-support",
  },
  {
    id: "sales",
    title: "Sales",
    icon: TrendingUp,
    description: "Qualify leads, follow up prospects, and close more deals.",
    testid: "card-type-sales",
  },
  {
    id: "personal-assistant",
    title: "Personal Assistant",
    icon: UserCheck,
    description: "Manage your calendar, emails, and daily tasks intelligently.",
    testid: "card-type-personal-assistant",
  },
  {
    id: "custom",
    title: "Custom",
    icon: Sliders,
    description: "Build a fully custom agent tailored to your exact workflow.",
    testid: "card-type-custom",
  },
];

const AI_MODELS = [
  {
    id: "gemini",
    title: "Gemini",
    icon: SiGoogle,
    subtitle: "Google's most capable multimodal model.",
    testid: "card-model-gemini",
  },
  {
    id: "openai",
    title: "OpenAI",
    icon: SiOpenai,
    subtitle: "Industry-leading GPT-4 and reasoning models.",
    testid: "card-model-openai",
  },
  {
    id: "claude",
    title: "Claude",
    icon: SiAnthropic,
    subtitle: "Anthropic's safe, helpful, and honest assistant.",
    testid: "card-model-claude",
  },
  {
    id: "grok",
    title: "Grok",
    icon: SiX,
    subtitle: "xAI's frontier model with real-time knowledge.",
    testid: "card-model-grok",
    isBeta: true,
  },
];

export default function CreateAgentMain() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    agentType: "",
    aiModel: "",
  });
  const [nameError, setNameError] = useState(false);

  const handleNext = () => {
    if (currentStep === 1 && formData.name.trim().length < 2) {
      setNameError(true);
      return;
    }
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleCreate = () => {
    const agent = {
      id: crypto.randomUUID(),
      name: formData.name,
      description: formData.description,
      agentType: formData.agentType,
      aiModel: formData.aiModel,
      createdAt: new Date().toISOString(),
      status: "ready" as const,
    };
    saveAgent(agent);
    setLocation(`/workspace/${agent.id}`);
  };

  const selectedAgentType = AGENT_TYPES.find((t) => t.id === formData.agentType);
  const selectedAiModel = AI_MODELS.find((m) => m.id === formData.aiModel);

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Name your agent</h2>
              <p className="text-muted-foreground">Give your AI agent a name and describe what it should do.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Agent Name</label>
                <input
                  type="text"
                  placeholder="e.g. Support Hero"
                  data-testid="input-agent-name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (e.target.value.trim().length >= 2) setNameError(false);
                  }}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 w-full"
                />
                {nameError && (
                  <p className="text-red-400 text-sm mt-1">Name must be at least 2 characters.</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">Agent Description</label>
                <textarea
                  rows={4}
                  placeholder="Describe what this agent will do..."
                  data-testid="input-agent-description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 w-full resize-none"
                />
              </div>
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">What will your agent do?</h2>
              <p className="text-muted-foreground">Select the primary role for your AI agent.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AGENT_TYPES.map((type) => {
                const Icon = type.icon;
                const isSelected = formData.agentType === type.id;
                
                return (
                  <div
                    key={type.id}
                    data-testid={type.testid}
                    onClick={() => setFormData({ ...formData, agentType: type.id })}
                    className={`rounded-2xl p-5 cursor-pointer transition-all ${
                      isSelected
                        ? "border-2 border-primary bg-primary/10 shadow-[0_0_20px_rgba(99,102,241,0.15)]"
                        : "border border-white/5 bg-white/[0.02] hover:border-primary/30 hover:bg-primary/5"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-bold text-white mb-1">{type.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{type.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Power your agent</h2>
              <p className="text-muted-foreground">Select the AI model that will run your agent.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AI_MODELS.map((model) => {
                const Icon = model.icon;
                const isSelected = formData.aiModel === model.id;
                
                return (
                  <div
                    key={model.id}
                    data-testid={model.testid}
                    onClick={() => setFormData({ ...formData, aiModel: model.id })}
                    className={`rounded-2xl p-5 cursor-pointer transition-all relative ${
                      isSelected
                        ? "border-2 border-primary bg-primary/10 shadow-[0_0_20px_rgba(99,102,241,0.15)]"
                        : "border border-white/5 bg-white/[0.02] hover:border-primary/30 hover:bg-primary/5"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      {model.isBeta && (
                        <span className="text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-full font-medium">
                          Beta
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-white mb-1">{model.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{model.subtitle}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Review your agent</h2>
              <p className="text-muted-foreground">Everything look good? Create your agent when you're ready.</p>
            </div>
            
            <div className="border border-white/10 bg-white/[0.02] rounded-2xl p-6 space-y-4">
              <div className="flex flex-col gap-1">
                <span className="text-muted-foreground text-sm">Agent Name</span>
                <span className="text-white font-medium">{formData.name || "—"}</span>
              </div>
              
              <div className="border-t border-white/5"></div>
              
              <div className="flex flex-col gap-1">
                <span className="text-muted-foreground text-sm">Description</span>
                <span className="text-white line-clamp-2">{formData.description || "—"}</span>
              </div>
              
              <div className="border-t border-white/5"></div>
              
              <div className="flex flex-col gap-1">
                <span className="text-muted-foreground text-sm">Agent Type</span>
                <div className="flex items-center gap-2">
                  {selectedAgentType ? (
                    <>
                      <selectedAgentType.icon className="w-4 h-4 text-primary" />
                      <span className="text-white font-medium">{selectedAgentType.title}</span>
                    </>
                  ) : (
                    <span className="text-white font-medium">—</span>
                  )}
                </div>
              </div>
              
              <div className="border-t border-white/5"></div>
              
              <div className="flex flex-col gap-1">
                <span className="text-muted-foreground text-sm">AI Model</span>
                <div className="flex items-center gap-2">
                  {selectedAiModel ? (
                    <>
                      <selectedAiModel.icon className="w-4 h-4 text-primary" />
                      <span className="text-white font-medium">{selectedAiModel.title}</span>
                    </>
                  ) : (
                    <span className="text-white font-medium">—</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="flex-1 overflow-y-auto bg-background p-8">
      <div className="max-w-2xl mx-auto w-full">
        {/* Stepper */}
        <div className="mb-12">
          <div className="flex items-center justify-between relative">
            {STEPS.map((step, index) => {
              const isActive = currentStep === step.num;
              const isCompleted = currentStep > step.num;
              
              return (
                <div key={step.num} className="flex flex-col items-center relative z-10">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                      isActive || isCompleted
                        ? "bg-primary text-white"
                        : "bg-white/5 border border-white/10 text-muted-foreground"
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4" /> : step.num}
                  </div>
                  <span
                    className={`mt-2 text-xs font-medium absolute -bottom-6 whitespace-nowrap ${
                      isActive || isCompleted ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
            
            {/* Connecting lines */}
            <div className="absolute top-4 left-0 w-full h-[1px] bg-white/10 -z-10 px-4">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer actions */}
        <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
          <div>
            {currentStep > 1 && currentStep < 4 && (
              <Button
                variant="ghost"
                onClick={handleBack}
                className="text-muted-foreground hover:text-white"
              >
                Back
              </Button>
            )}
          </div>
          
          <div className="flex-1 flex flex-col items-end">
            {currentStep < 4 ? (
              <Button onClick={handleNext} className="bg-primary text-primary-foreground px-8">
                Next
              </Button>
            ) : (
              <div className="w-full">
                <Button
                  onClick={handleCreate}
                  className="w-full h-14 bg-primary text-primary-foreground text-lg"
                  data-testid="button-create-agent-submit"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Create Agent
                </Button>
                <div className="text-center mt-4">
                  <button 
                    onClick={handleBack}
                    className="text-muted-foreground text-sm hover:text-white transition-colors"
                  >
                    Back
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
