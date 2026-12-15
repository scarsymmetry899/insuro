export type VoiceLanguage = "en" | "hi" | "te";

export interface VoiceProvider {
  name: "sarvam" | "browser";
  speak(text: string, lang: VoiceLanguage): Promise<void>;
}

export async function speakWithProvider(text: string, lang: VoiceLanguage): Promise<"sarvam" | "browser"> {
  if (typeof window === "undefined" || !text.trim()) return "browser";

  try {
    const res = await fetch("/api/voice/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, language: lang }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.audioBase64) {
        const audio = new Audio(`data:audio/wav;base64,${data.audioBase64}`);
        await audio.play();
        return "sarvam";
      }
    }
  } catch {
    // Fall back to browser speechSynthesis
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "hi" ? "hi-IN" : lang === "te" ? "te-IN" : "en-IN";
    window.speechSynthesis.speak(utter);
  }
  return "browser";
}
