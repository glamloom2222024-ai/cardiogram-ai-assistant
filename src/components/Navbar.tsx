import { useLanguage } from "@/contexts/LanguageContext";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export function Navbar() {
  const { lang, setLang } = useLanguage();

  return (
    <header className="h-14 flex items-center justify-between border-b border-border/50 px-4 glass-card rounded-none border-x-0 border-t-0">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLang(lang === "en" ? "hi" : "en")}
          className="text-muted-foreground hover:text-foreground gap-1.5"
        >
          <Globe className="h-4 w-4" />
          {lang === "en" ? "हिंदी" : "EN"}
        </Button>
      </div>
    </header>
  );
}
