const GEMINI_KEY = "nova_gemini_key";

export function getGeminiKey(): string {
  return localStorage.getItem(GEMINI_KEY) || "";
}

export function setGeminiKey(key: string): void {
  if (key.trim()) localStorage.setItem(GEMINI_KEY, key.trim());
  else localStorage.removeItem(GEMINI_KEY);
}

export function clearGeminiKey(): void {
  localStorage.removeItem(GEMINI_KEY);
}
