import { useLanguage } from "@/contexts/LanguageContext";
import { Activity, BarChart3, Users, FileHeart } from "lucide-react";

const Index = () => {
  const { t } = useLanguage();

  const stats = [
    { label: t("totalScans"), value: "1,284", icon: FileHeart, color: "text-primary" },
    { label: t("accuracy"), value: "97.3%", icon: BarChart3, color: "text-success" },
    { label: t("activePatients"), value: "342", icon: Users, color: "text-warning" },
    { label: t("recentAnalysis"), value: "28", icon: Activity, color: "text-destructive" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{t("welcomeTitle")}</h1>
        <p className="text-muted-foreground mt-1">{t("welcomeDesc")}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="glass-card p-5 hover:border-primary/30 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-3">
              <stat.icon className={`h-5 w-5 ${stat.color} group-hover:scale-110 transition-transform`} />
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">{t("recentAnalysis")}</h2>
        <div className="space-y-3">
          {[
            { id: "ECG-001", result: "Normal", confidence: 96, color: "bg-success" },
            { id: "ECG-002", result: "MI", confidence: 89, color: "bg-destructive" },
            { id: "ECG-003", result: "HB", confidence: 82, color: "bg-warning" },
            { id: "ECG-004", result: "PMI", confidence: 91, color: "bg-destructive" },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${item.color}`} />
                <span className="text-sm font-medium text-foreground">{item.id}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-foreground">{item.result}</span>
                <span className="text-sm text-muted-foreground">{item.confidence}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
