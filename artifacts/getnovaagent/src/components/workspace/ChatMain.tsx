import { useState, useRef, useEffect } from "react";
import { Bot, RefreshCw, MoreVertical, Paperclip, Send, AlertCircle, Key } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { type Agent } from "@/lib/agentStore";
import { getGeminiKey } from "@/lib/settingsStore";
import { streamGeminiResponse, resolveGeminiModelId, type ChatMessage } from "@/lib/geminiClient";

type Message = {
  id: number;
  from: "agent" | "user";
  text: string;
  timestamp: string;
};

export default function ChatMain({ agent }: { agent?: Agent | null }) {
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, from: "agent", text: "Hello! I'm your AI Agent. How can I help you today?", timestamp: "Just now" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const streamingIdRef = useRef<number | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  const apiKey = getGeminiKey();
  const hasApiKey = Boolean(apiKey);

  // Build Gemini history from current messages (exclude the initial greeting from history)
  const buildHistory = (msgs: Message[]): ChatMessage[] => {
    return msgs.slice(1).map(m => ({
      role: m.from === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));
  };

  const handleSend = async () => {
    if (!inputValue.trim() || isStreaming) return;
    setError(null);

    const userText = inputValue.trim();
    const userMsg: Message = { id: Date.now(), from: "user", text: userText, timestamp: "Just now" };
    
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsStreaming(true);

    if (!hasApiKey) {
      setTimeout(() => {
        setIsStreaming(false);
        setError("No Gemini API key configured. Go to Settings to add your key.");
      }, 500);
      return;
    }

    // Create a placeholder streaming message
    const agentMsgId = Date.now() + 1;
    streamingIdRef.current = agentMsgId;
    setMessages(prev => [...prev, { id: agentMsgId, from: "agent", text: "", timestamp: "Just now" }]);

    const history = buildHistory([...messages, userMsg]);
    // Remove last message from history since it's the one we're sending
    const historyWithoutLast = history.slice(0, -1);

    const modelId = resolveGeminiModelId(agent?.aiModel || "gemini");

    await streamGeminiResponse(
      apiKey,
      modelId,
      historyWithoutLast,
      userText,
      (chunk) => {
        // Append chunk to the streaming message
        setMessages(prev => prev.map(m =>
          m.id === agentMsgId ? { ...m, text: m.text + chunk } : m
        ));
      },
      () => {
        setIsStreaming(false);
        streamingIdRef.current = null;
      },
      (err) => {
        setIsStreaming(false);
        streamingIdRef.current = null;
        // Remove the empty placeholder message
        setMessages(prev => prev.filter(m => m.id !== agentMsgId));
        // Parse common error types
        const msg = err.message || "Unknown error";
        if (msg.includes("API_KEY_INVALID") || msg.includes("API key not valid")) {
          setError("Invalid API key. Please check your Gemini API key in Settings.");
        } else if (msg.includes("RESOURCE_EXHAUSTED") || msg.includes("quota")) {
          setError("API quota exceeded. Please try again later or check your Google AI Studio usage.");
        } else if (msg.includes("PERMISSION_DENIED")) {
          setError("Permission denied. Your API key may not have access to this model.");
        } else {
          setError("Something went wrong: " + msg);
        }
      }
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col flex-1 min-w-0 h-screen bg-background relative">
      {/* Top bar */}
      <div className="border-b border-white/5 px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
            <Bot className="w-4 h-4 text-primary" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold text-sm" data-testid="text-agent-name">{agent?.name || "AI Agent"}</span>
            <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1.5 text-[11px] font-medium">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              {agent?.status === "ready" ? "Ready" : "Active"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-muted-foreground hover:text-white transition-colors" title="Reset conversation" onClick={() => { setMessages([{ id: 1, from: "agent", text: "Hello! I'm your AI Agent. How can I help you today?", timestamp: "Just now" }]); setError(null); }}>
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-muted-foreground hover:text-white transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* No API key banner */}
      {!hasApiKey && (
        <div className="px-6 py-3 bg-amber-500/5 border-b border-amber-500/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-amber-400">
            <Key className="w-4 h-4 shrink-0" />
            <span className="text-[13px]">Add your Gemini API key in Settings to enable AI responses.</span>
          </div>
          <button onClick={() => setLocation("/settings")} className="text-[12px] text-primary hover:text-primary/80 font-medium whitespace-nowrap border border-primary/20 hover:border-primary/40 px-3 py-1 rounded-lg transition-colors" data-testid="link-go-to-settings">
            Go to Settings
          </button>
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex items-end gap-3 ${msg.from === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              {msg.from === "agent" && (
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0 mb-5">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
              )}
              <div className={`flex flex-col max-w-[70%] ${msg.from === "user" ? "items-end" : "items-start"}`}>
                <div className={`px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${msg.from === "agent" ? "bg-white/[0.04] border border-white/5 rounded-2xl rounded-tl-sm text-white" : "bg-primary text-white rounded-2xl rounded-tr-sm"}`}>
                  {msg.text}
                  {/* Blinking cursor for the actively streaming message */}
                  {isStreaming && streamingIdRef.current === msg.id && (
                    <span className="inline-block w-0.5 h-4 bg-white/70 ml-0.5 align-middle animate-pulse" />
                  )}
                  {/* Show typing dots if streaming message is still empty */}
                  {isStreaming && streamingIdRef.current === msg.id && msg.text === "" && (
                    <span className="flex gap-1.5 py-0.5 items-center h-4">
                      <motion.span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 inline-block" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                      <motion.span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 inline-block" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                      <motion.span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 inline-block" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
                    </span>
                  )}
                </div>
                <div className={`text-[11px] text-muted-foreground/50 mt-1 ${msg.from === "agent" ? "ml-1" : "mr-1"}`}>
                  {msg.timestamp}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Error banner */}
        {error && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-3 bg-red-500/5 border border-red-500/15 rounded-2xl px-4 py-3" data-testid="text-chat-error">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span className="text-sm text-red-300/90 leading-relaxed">{error}</span>
            <button onClick={() => setError(null)} className="ml-auto text-red-400/50 hover:text-red-400 transition-colors text-xs">Dismiss</button>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="p-4 border-t border-white/5 shrink-0 bg-background/80 backdrop-blur-sm">
        <div className="bg-white/[0.03] border border-white/8 rounded-2xl overflow-hidden flex flex-col focus-within:border-primary/50 focus-within:bg-white/[0.05] transition-colors">
          <textarea
            rows={1}
            placeholder={isStreaming ? "Waiting for response..." : "Message your agent..."}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isStreaming}
            className="w-full bg-transparent px-4 pt-3 pb-1 text-white text-sm placeholder:text-muted-foreground/40 focus:outline-none resize-none min-h-[44px] disabled:opacity-50"
            data-testid="input-chat-message"
          />
          <div className="px-3 pb-3 pt-1 flex items-center justify-between">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground/50 hover:text-white hover:bg-white/5 transition-colors" data-testid="button-attachment">
              <Paperclip className="w-4 h-4" />
            </button>
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isStreaming}
              className="rounded-xl w-9 h-9 bg-primary flex items-center justify-center hover:bg-primary/90 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-white shadow-sm shadow-primary/20"
              data-testid="button-send-message"
            >
              {isStreaming
                ? <motion.div className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
                : <Send className="w-4 h-4 ml-0.5" />
              }
            </button>
          </div>
        </div>
        {isStreaming && (
          <p className="text-[11px] text-muted-foreground/40 text-center mt-2">Gemini is responding...</p>
        )}
      </div>
    </div>
  );
}