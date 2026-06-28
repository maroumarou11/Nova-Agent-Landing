import { useState, useRef, useEffect } from "react";
import { Bot, RefreshCw, MoreVertical, Paperclip, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { type Agent } from "@/lib/agentStore";

type Message = {
  id: number;
  from: "agent" | "user";
  text: string;
  timestamp: string;
};

export default function ChatMain({ agent }: { agent?: Agent | null }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      from: "agent",
      text: "Hello! I'm your AI Agent. How can I help you today?",
      timestamp: "Just now",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newUserMsg: Message = {
      id: Date.now(),
      from: "user",
      text: inputValue.trim(),
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const newAgentMsg: Message = {
        id: Date.now() + 1,
        from: "agent",
        text: "I understand. Let me help you with that! (Note: AI responses are not enabled yet.)",
        timestamp: "Just now",
      };
      setMessages((prev) => [...prev, newAgentMsg]);
    }, 1500);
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
            <span className="text-white font-semibold text-sm">{agent?.name || "AI Agent"}</span>
            <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1.5 text-[11px] font-medium">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              {agent?.status === "ready" ? "Ready" : "Active"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-muted-foreground hover:text-white transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-muted-foreground hover:text-white transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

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
                <div 
                  className={`px-4 py-3 text-sm leading-relaxed ${
                    msg.from === "agent" 
                      ? "bg-white/[0.04] border border-white/5 rounded-2xl rounded-tl-sm text-white" 
                      : "bg-primary text-white rounded-2xl rounded-tr-sm"
                  }`}
                >
                  {msg.text}
                </div>
                <div className={`text-[11px] text-muted-foreground/50 mt-1 ${msg.from === "agent" ? "ml-1" : "mr-1"}`}>
                  {msg.timestamp}
                </div>
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-end gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0 mb-5">
                <Bot className="w-4 h-4 text-primary" />
              </div>
              <div className="flex flex-col items-start max-w-[70%]">
                <div className="bg-white/[0.04] border border-white/5 rounded-2xl rounded-tl-sm px-4 py-4 flex gap-1.5 h-[44px] items-center">
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="p-4 border-t border-white/5 shrink-0 bg-background/80 backdrop-blur-sm">
        <div className="bg-white/[0.03] border border-white/8 rounded-2xl overflow-hidden flex flex-col focus-within:border-primary/50 focus-within:bg-white/[0.05] transition-colors">
          <textarea
            rows={1}
            placeholder="Message your agent..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent px-4 pt-3 pb-1 text-white text-sm placeholder:text-muted-foreground/40 focus:outline-none resize-none min-h-[44px]"
            data-testid="input-chat-message"
          />
          <div className="px-3 pb-3 pt-1 flex items-center justify-between">
            <button 
              className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground/50 hover:text-white hover:bg-white/5 transition-colors"
              data-testid="button-attachment"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <button 
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="rounded-xl w-9 h-9 bg-primary flex items-center justify-center hover:bg-primary/90 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-white shadow-sm shadow-primary/20"
              data-testid="button-send-message"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
