import { removeToken } from "@/lib/auth";
import { useLocation, Link, useRoute } from "wouter";
import { useTheme } from "@/hooks/use-theme";
import { useAdminLanguage } from "@/hooks/use-admin-language";
import { Sun, Moon, LayoutDashboard, Settings, Globe, Briefcase, FolderKanban, MessageSquare, Shield, LogOut, Languages } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminLayoutProps {
  children: React.ReactNode;
  title: { en: string; ar: string };
}

export default function AdminLayout({ children, title }: AdminLayoutProps) {
  const [, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { t, lang, setLang, dir } = useAdminLanguage();

  const handleLogout = () => {
    removeToken();
    setLocation("/admin-login");
  };

  const NavLink = ({ href, icon: Icon, children }: { href: string; icon: any; children: React.ReactNode }) => {
    const [isActive] = useRoute(href);
    return (
      <Link 
        href={href} 
        className={cn(
          "flex items-center gap-3 p-3 rounded-md transition-colors text-sm font-medium",
          isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
        )}
      >
        <Icon size={18} />
        {children}
      </Link>
    );
  };

  return (
    <div dir={dir} className="min-h-screen flex bg-background">
      <aside className="w-64 bg-card border-e flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="font-serif text-xl font-bold tracking-tighter uppercase">ArchHive</h2>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="p-2 hover:bg-muted rounded-full transition-colors flex items-center gap-1"
              aria-label="Toggle admin language"
              title={t("Switch to Arabic", "التبديل إلى الإنجليزية")}
            >
              <Languages size={16} />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-muted rounded-full transition-colors"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
          <NavLink href="/admin" icon={LayoutDashboard}>{t("Dashboard", "لوحة القيادة")}</NavLink>
          <NavLink href="/admin/settings" icon={Settings}>{t("Site Settings", "إعدادات الموقع")}</NavLink>
          <NavLink href="/admin/seo" icon={Globe}>{t("SEO Meta", "بيانات السيو")}</NavLink>
          <NavLink href="/admin/services" icon={Briefcase}>{t("Services", "الخدمات")}</NavLink>
          <NavLink href="/admin/projects" icon={FolderKanban}>{t("Projects", "المشاريع")}</NavLink>
          <NavLink href="/admin/messages" icon={MessageSquare}>{t("Messages", "الرسائل")}</NavLink>
          <NavLink href="/admin/change-password" icon={Shield}>{t("Security", "الأمان")}</NavLink>
        </nav>
        <div className="p-4 border-t">
          <button 
            onClick={handleLogout} 
            className="w-full flex items-center gap-3 p-3 text-destructive hover:bg-destructive/10 rounded-md text-sm font-medium transition-colors"
          >
            <LogOut size={18} />
            {t("Logout", "تسجيل الخروج")}
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto bg-muted/20">
        <header className="h-16 border-b bg-card flex items-center px-8 sticky top-0 z-10">
          <h1 className="text-lg font-serif font-bold">{t(title.en, title.ar)}</h1>
        </header>
        <div className="p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
