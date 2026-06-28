import { useState, useEffect } from "react";
import { SiGoogle } from "react-icons/si";
import { Lock, Eye, EyeOff, Info, ShieldCheck, ExternalLink } from "lucide-react";
import { getGeminiKey, setGeminiKey, clearGeminiKey } from "@/lib/settingsStore";

export default function SettingsMain() {
  const [apiKey, setApiKey] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [isSaved, setIsSaved] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const key = getGeminiKey();
    if (key) {
      setApiKey(key);
      setIsSaved(true);
    }
  }, []);

  const handleSaveKey = () => {
    if (inputValue.trim()) {
      setGeminiKey(inputValue);
      setApiKey(inputValue.trim());
      setIsSaved(true);
      setInputValue("");
    }
  };

  const handleRemoveKey = () => {
    clearGeminiKey();
    setApiKey("");
    setIsSaved(false);
    setIsRevealed(false);
  };

  return (
    <main className="flex-1 overflow-y-auto bg-background p-8">
      <div className="max-w-2xl mx-auto">
        <header className="mb-10">
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your API keys and preferences.</p>
        </header>

        <section>
          <h2 className="text-[11px] uppercase tracking-widest text-muted-foreground/40 mb-3">
            GEMINI API KEY
          </h2>
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex flex-col gap-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-primary/20 rounded-xl flex items-center justify-center shrink-0">
                  <SiGoogle className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">Gemini API Key</div>
                  <div className="text-[11px] text-muted-foreground/60">Required for AI chat</div>
                </div>
              </div>
              {isSaved ? (
                <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full text-[11px] flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                  Connected
                </div>
              ) : (
                <div className="bg-white/5 text-muted-foreground border border-white/10 px-2.5 py-1 rounded-full text-[11px]">
                  Not configured
                </div>
              )}
            </div>

            {isSaved ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3 text-sm text-white font-mono bg-white/[0.03] border border-white/5 rounded-xl px-4 py-2.5 flex-1">
                  <Lock className="w-4 h-4 text-muted-foreground/50 shrink-0" />
                  <span className="flex-1 truncate">
                    {isRevealed ? apiKey : "AIza••••••••••••••••••••••••••••••••"}
                  </span>
                  <button
                    onClick={() => setIsRevealed(!isRevealed)}
                    className="text-muted-foreground/50 hover:text-white transition-colors"
                  >
                    {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <button
                  onClick={handleRemoveKey}
                  data-testid="button-remove-key"
                  className="text-red-400/70 hover:text-red-400 text-xs border border-red-500/10 hover:border-red-500/30 hover:bg-red-500/5 px-3 py-1.5 rounded-lg transition-colors shrink-0"
                >
                  Remove Key
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 mt-1">
                <label className="text-sm text-white font-medium">Paste your API key</label>
                <div className="flex items-center gap-3">
                  <div className="relative flex-1 flex items-center">
                    <input
                      type={isRevealed ? "text" : "password"}
                      placeholder="AIza..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      data-testid="input-api-key"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <button
                      onClick={() => setIsRevealed(!isRevealed)}
                      className="absolute right-3 text-muted-foreground/50 hover:text-white transition-colors"
                    >
                      {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <button
                    onClick={handleSaveKey}
                    disabled={!inputValue.trim()}
                    data-testid="button-save-key"
                    className="bg-primary text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 h-[46px]"
                  >
                    Save Key
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-primary/5 border border-primary/10 rounded-2xl p-5 flex flex-col gap-3 mt-4">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-white">How to get your Gemini API key</span>
            </div>
            <ol className="list-decimal pl-5 text-sm text-muted-foreground leading-relaxed space-y-1">
              <li>Go to Google AI Studio at aistudio.google.com</li>
              <li>Sign in with your Google account</li>
              <li>Click "Get API key" in the left sidebar</li>
              <li>Create a new API key or copy an existing one</li>
              <li>Paste it in the field above and click "Save Key"</li>
            </ol>
            <div className="mt-2 flex items-center justify-between">
              <div className="text-[11px] text-muted-foreground/50 flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                Your API key is stored only in your browser. It is never sent to our servers.
              </div>
              <a
                href="https://aistudio.google.com"
                target="_blank"
                rel="noreferrer"
                data-testid="link-aistudio"
                className="flex items-center gap-1.5 text-xs text-primary border border-primary/20 hover:border-primary/40 px-3 py-1.5 rounded-lg transition-colors bg-primary/5"
              >
                Open Google AI Studio
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-[11px] uppercase tracking-widest text-muted-foreground/40 mb-3">
            PREFERENCES
          </h2>
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <div className="text-sm text-white font-medium">Default AI Model</div>
              <div className="flex items-center gap-3">
                <div className="text-sm text-white">Gemini 2.0 Flash</div>
                <div className="text-[11px] text-muted-foreground/50 border border-white/10 rounded px-2 py-0.5">Change in agent settings</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
