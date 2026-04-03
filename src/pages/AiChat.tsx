import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useEcgResult } from "@/contexts/EcgResultContext";
import { Send, Bot, User, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const conditionInfo: Record<string, { en: string; hi: string }> = {
  Normal: {
    en: "The ECG shows a normal sinus rhythm. No abnormalities detected. The heart appears to be functioning within normal parameters.",
    hi: "ईसीजी सामान्य साइनस लय दिखाता है। कोई असामान्यता नहीं पाई गई। हृदय सामान्य मापदंडों के भीतर कार्य कर रहा है।",
  },
  HB: {
    en: "Heart Block (HB) detected. This indicates a delay or disruption in the electrical signals that control the heartbeat. Consult a cardiologist for further evaluation and possible treatment.",
    hi: "हार्ट ब्लॉक (HB) का पता चला। यह हृदय की धड़कन को नियंत्रित करने वाले विद्युत संकेतों में देरी या व्यवधान को इंगित करता है। आगे के मूल्यांकन के लिए हृदय रोग विशेषज्ञ से परामर्श करें।",
  },
  MI: {
    en: "Myocardial Infarction (MI) detected — commonly known as a heart attack. This is a serious condition requiring immediate medical attention. The ECG patterns suggest active or recent damage to heart muscle tissue.",
    hi: "मायोकार्डियल इन्फार्क्शन (MI) का पता चला — जिसे आम तौर पर दिल का दौरा कहा जाता है। यह एक गंभीर स्थिति है जिसमें तत्काल चिकित्सा सहायता की आवश्यकता है।",
  },
  PMI: {
    en: "Previous Myocardial Infarction (PMI) detected. The ECG shows patterns consistent with a past heart attack. The heart muscle shows signs of previous damage. Regular monitoring and follow-up with a cardiologist is recommended.",
    hi: "पिछला मायोकार्डियल इन्फार्क्शन (PMI) का पता चला। ईसीजी पिछले दिल के दौरे के अनुरूप पैटर्न दिखाता है। नियमित निगरानी और हृदय रोग विशेषज्ञ के साथ अनुवर्ती कार्रवाई की सिफारिश की जाती है।",
  },
};

const AiChat = () => {
  const { t, lang } = useLanguage();
  const { lastResult } = useEcgResult();

  const getInitialMessage = (): string => {
    if (!lastResult) {
      return lang === "en"
        ? "No ECG analysis available yet. Please upload and analyze an ECG image first, then come back to ask questions about the result."
        : "अभी तक कोई ईसीजी विश्लेषण उपलब्ध नहीं है। कृपया पहले एक ईसीजी छवि अपलोड और विश्लेषण करें, फिर परिणाम के बारे में प्रश्न पूछने के लिए यहां आएं।";
    }
    const info = conditionInfo[lastResult.prediction]?.[lang] ?? "";
    const prefix = lang === "en"
      ? `Your last ECG result: **${lastResult.prediction}** (${(lastResult.confidence * 100).toFixed(1)}% confidence). `
      : `आपका अंतिम ईसीजी परिणाम: **${lastResult.prediction}** (${(lastResult.confidence * 100).toFixed(1)}% विश्वास)। `;
    return prefix + info + (lang === "en" ? "\n\nAsk me anything about this result." : "\n\nइस परिणाम के बारे में कुछ भी पूछें।");
  };

  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: getInitialMessage() },
  ]);
  const [input, setInput] = useState("");

  const generateResponse = (question: string): string => {
    if (!lastResult) {
      return lang === "en"
        ? "Please upload and analyze an ECG image first."
        : "कृपया पहले एक ईसीजी छवि अपलोड और विश्लेषण करें।";
    }

    const pred = lastResult.prediction;
    const q = question.toLowerCase();

    if (q.includes("serious") || q.includes("danger") || q.includes("गंभीर") || q.includes("खतर")) {
      if (pred === "MI") return lang === "en" ? "MI (Myocardial Infarction) is a very serious condition. Seek immediate emergency medical care." : "MI (मायोकार्डियल इन्फार्क्शन) एक बहुत गंभीर स्थिति है। तत्काल आपातकालीन चिकित्सा सहायता लें।";
      if (pred === "PMI") return lang === "en" ? "PMI indicates a past heart attack. While not immediately life-threatening, regular cardiology follow-ups are essential." : "PMI पिछले दिल के दौरे को इंगित करता है। नियमित हृदय रोग विशेषज्ञ के साथ अनुवर्ती कार्रवाई आवश्यक है।";
      if (pred === "HB") return lang === "en" ? "Heart Block severity varies. Some forms may require a pacemaker. Consult a cardiologist for grading." : "हार्ट ब्लॉक की गंभीरता भिन्न होती है। कुछ रूपों में पेसमेकर की आवश्यकता हो सकती है।";
      return lang === "en" ? "Your ECG appears normal. No immediate concerns." : "आपका ईसीजी सामान्य दिखता है। कोई तत्काल चिंता नहीं।";
    }

    if (q.includes("treatment") || q.includes("what should") || q.includes("इलाज") || q.includes("क्या करना")) {
      if (pred === "Normal") return lang === "en" ? "No treatment needed — maintain a healthy lifestyle with regular exercise and balanced diet." : "किसी उपचार की आवश्यकता नहीं — नियमित व्यायाम और संतुलित आहार के साथ स्वस्थ जीवनशैली बनाए रखें।";
      return lang === "en" ? `For ${pred}, please consult a cardiologist immediately. They will recommend appropriate treatment based on a full clinical evaluation.` : `${pred} के लिए, कृपया तुरंत हृदय रोग विशेषज्ञ से परामर्श करें।`;
    }

    return lang === "en"
      ? `Based on the ${pred} result (${(lastResult.confidence * 100).toFixed(1)}% confidence), I recommend consulting a healthcare professional for personalized advice. Is there anything specific about the ${pred} condition you'd like to know?`
      : `${pred} परिणाम (${(lastResult.confidence * 100).toFixed(1)}% विश्वास) के आधार पर, मैं व्यक्तिगत सलाह के लिए स्वास्थ्य पेशेवर से परामर्श करने की सलाह देता हूं। क्या आप ${pred} स्थिति के बारे में कुछ विशिष्ट जानना चाहेंगे?`;
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    const question = input;
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: generateResponse(question) },
      ]);
    }, 800);
  };

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-8rem)] flex flex-col animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-foreground">{t("aiChat")}</h1>
        {lastResult && (
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium ${
            lastResult.prediction === "Normal" ? "bg-success/10 text-success" :
            lastResult.prediction === "HB" ? "bg-warning/10 text-warning" :
            "bg-destructive/10 text-destructive"
          }`}>
            {lang === "en" ? "Last result" : "अंतिम परिणाम"}: {lastResult.prediction} ({(lastResult.confidence * 100).toFixed(1)}%)
          </div>
        )}
      </div>

      {!lastResult && (
        <div className="flex items-center gap-2 mb-4 px-4 py-3 rounded-xl bg-warning/10 border border-warning/20">
          <AlertCircle className="h-4 w-4 text-warning shrink-0" />
          <p className="text-sm text-warning">
            {lang === "en" ? "Upload and analyze an ECG first to get context-aware responses." : "संदर्भ-जागरूक प्रतिक्रियाएँ प्राप्त करने के लिए पहले एक ईसीजी अपलोड और विश्लेषण करें।"}
          </p>
        </div>
      )}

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
            <div className={`max-w-[75%] px-4 py-3 rounded-xl text-sm whitespace-pre-line ${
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
