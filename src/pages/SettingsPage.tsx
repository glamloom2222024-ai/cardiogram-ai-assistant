import { useLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

const SettingsPage = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-foreground">{t("settings")}</h1>

      <div className="glass-card p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">{t("language")}</p>
              <p className="text-xs text-muted-foreground">English / हिंदी</p>
            </div>
          </div>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as "en" | "hi")}
            className="px-3 py-1.5 rounded-lg bg-secondary border border-border/50 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
