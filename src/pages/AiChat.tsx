import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const AiChat = () => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: t("chatWelcome") },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulated response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Based on the ECG analysis, the results indicate patterns consistent with the detected condition. Please consult a cardiologist for a detailed evaluation.",
        },
      ]);
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-8rem)] flex flex-col animate-fade-in">
      <h1 className="text-2xl font-bold text-foreground mb-4">{t("aiChat")}</h1>

      <div className="flex-1 glass-card p-4 overflow-y-auto space-y-4 mb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === "assistant" ? "bg-primary/10" : "bg-secondary"
            }`}>
              {msg.role === "assistant" ? (
                <Bot className="h-4 w-4 text-primary" />
              ) : (
                <User className="h-4 w-4 text-foreground" />
              )}
            </div>
            <div className={`max-w-[75%] px-4 py-3 rounded-xl text-sm ${
              msg.role === "assistant"
                ? "bg-secondary text-foreground"
                : "bg-primary/10 text-foreground"
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder={t("typeMessage")}
          className="flex-1 px-4 py-2.5 rounded-xl bg-secondary border border-border/50 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
        />
        <Button onClick={sendMessage} size="icon" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default AiChat;
