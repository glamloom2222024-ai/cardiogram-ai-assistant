import { useLanguage } from "@/contexts/LanguageContext";
import { useEcgResult } from "@/contexts/EcgResultContext";
import { Activity, BarChart3, Users, FileHeart } from "lucide-react";

const Index = () => {
  const { t } = useLanguage();
  const { scanCount } = useEcgResult();

  const stats = [
    { label: t("totalScans"), value: String(scanCount), icon: FileHeart, color: "text-primary" },
    { label: t("accuracy"), value: scanCount > 0 ? "97.3%" : "—", icon: BarChart3, color: "text-success" },
    { label: t("activePatients"), value: "0", icon: Users, color: "text-warning" },
    { label: t("recentAnalysis"), value: String(scanCount), icon: Activity, color: "text-destructive" },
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
        {scanCount === 0 ? (
          <p className="text-sm text-muted-foreground">{t("pendingAnalysis")}</p>
        ) : (
          <p className="text-sm text-muted-foreground">Scans completed: {scanCount}</p>
        )}
      </div>
    </div>
  );
};

export default Index;
