import React, { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "hi";

const translations: Record<string, Record<Lang, string>> = {
  dashboard: { en: "Dashboard", hi: "डैशबोर्ड" },
  uploadEcg: { en: "Upload ECG", hi: "ईसीजी अपलोड करें" },
  aiChat: { en: "AI Chat", hi: "एआई चैट" },
  settings: { en: "Settings", hi: "सेटिंग्स" },
  analyze: { en: "Analyze", hi: "विश्लेषण करें" },
  result: { en: "Result", hi: "परिणाम" },
  confidence: { en: "Confidence", hi: "विश्वास स्तर" },
  prediction: { en: "Prediction", hi: "पूर्वानुमान" },
  dragDrop: { en: "Drag & drop your ECG image here", hi: "अपनी ईसीजी छवि यहां खींचें और छोड़ें" },
  orBrowse: { en: "or click to browse", hi: "या ब्राउज़ करने के लिए क्लिक करें" },
  analyzing: { en: "Analyzing...", hi: "विश्लेषण हो रहा है..." },
  normal: { en: "Normal", hi: "सामान्य" },
  totalScans: { en: "Total Scans", hi: "कुल स्कैन" },
  accuracy: { en: "Accuracy", hi: "सटीकता" },
  activePatients: { en: "Active Patients", hi: "सक्रिय रोगी" },
  recentAnalysis: { en: "Recent Analysis", hi: "हालिया विश्लेषण" },
  welcomeTitle: { en: "Medical AI Dashboard", hi: "मेडिकल एआई डैशबोर्ड" },
  welcomeDesc: { en: "AI-powered ECG analysis for healthcare professionals", hi: "स्वास्थ्य पेशेवरों के लिए एआई-संचालित ईसीजी विश्लेषण" },
  typeMessage: { en: "Type your message...", hi: "अपना संदेश लिखें..." },
  send: { en: "Send", hi: "भेजें" },
  chatWelcome: { en: "Ask me anything about ECG analysis results", hi: "ईसीजी विश्लेषण परिणामों के बारे में कुछ भी पूछें" },
  login: { en: "Login", hi: "लॉगिन" },
  signup: { en: "Sign Up", hi: "साइन अप" },
  language: { en: "Language", hi: "भाषा" },
  noImageSelected: { en: "No image selected", hi: "कोई छवि चयनित नहीं" },
  ecgAnalysis: { en: "ECG Analysis", hi: "ईसीजी विश्लेषण" },
  uploadPreview: { en: "Upload & Preview", hi: "अपलोड और पूर्वावलोकन" },
  analysisResult: { en: "Analysis Result", hi: "विश्लेषण परिणाम" },
  pendingAnalysis: { en: "Upload an ECG image and click Analyze", hi: "ईसीजी छवि अपलोड करें और विश्लेषण क्लिक करें" },
  removeImage: { en: "Remove", hi: "हटाएं" },
  theme: { en: "Theme", hi: "थीम" },
  notifications: { en: "Notifications", hi: "सूचनाएं" },
  profile: { en: "Profile", hi: "प्रोफ़ाइल" },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("en");
  const t = (key: string) => translations[key]?.[lang] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
