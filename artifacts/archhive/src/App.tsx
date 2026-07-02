import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from "react-helmet-async";
import NotFound from "@/pages/not-found";
import { LanguageProvider, useLanguage } from "@/hooks/use-language";
import { setupApiClient } from "@/lib/api-setup";
import { useEffect } from "react";
import { getToken, removeToken } from "@/lib/auth";
import { useTheme } from "@/hooks/use-theme";
import { useGetSettings } from "@workspace/api-client-react";
import { FaWhatsapp } from "react-icons/fa";
import { Moon, Sun } from "lucide-react";
import { QueryCache, MutationCache } from "@tanstack/react-query";

// Public Pages
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Portfolio from "@/pages/Portfolio";
import Contact from "@/pages/Contact";
import Testimonials from "@/pages/Testimonials";
import ProjectDetail from "@/pages/ProjectDetail";

// Admin Pages
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminSettings from "@/pages/admin/Settings";
import AdminSeo from "@/pages/admin/Seo";
import AdminServices from "@/pages/admin/Services";
import AdminProjects from "@/pages/admin/Projects";
import AdminTestimonials from "@/pages/admin/Testimonials";
import AdminMessages from "@/pages/admin/Messages";
import AdminChangePassword from "@/pages/admin/ChangePassword";

setupApiClient();
const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error: any) => {
      if (error.status === 401) {
        removeToken();
        window.location.href = "/admin-login";
      }
    },
  }),
  mutationCache: new MutationCache({
    onError: (error: any) => {
      if (error.status === 401) {
        removeToken();
        window.location.href = "/admin-login";
      }
    },
  }),
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

function ProtectedRoute({ component: Component, ...rest }: any) {
  const [location, setLocation] = useLocation();
  
  useEffect(() => {
    if (!getToken()) {
      setLocation("/admin-login");
    }
  }, [location, setLocation]);

  return getToken() ? <Component {...rest} /> : null;
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { data: settings } = useGetSettings();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground transition-colors duration-300">
      <header className="p-6 md:px-12 flex justify-between items-center border-b border-border/50 sticky top-0 bg-background/80 backdrop-blur z-50">
        <a href="/" className="font-serif text-2xl font-bold tracking-tighter uppercase cursor-pointer">
          {settings ? (lang === 'en' ? settings.nameEn : settings.nameAr) : "ArchHive"}
        </a>
        <nav className="hidden md:flex gap-8 items-center text-sm font-medium tracking-wide">
          <a href="/" className="hover:text-muted-foreground transition-colors">{t("Home", "الرئيسية")}</a>
          <a href="/about" className="hover:text-muted-foreground transition-colors">{t("About", "من نحن")}</a>
          <a href="/portfolio" className="hover:text-muted-foreground transition-colors">{t("Portfolio", "أعمالنا")}</a>
          <a href="/services" className="hover:text-muted-foreground transition-colors">{t("Services", "خدماتنا")}</a>
          <a href="/testimonials" className="hover:text-muted-foreground transition-colors">{t("Testimonials", "آراء العملاء")}</a>
          <a href="/contact" className="hover:text-muted-foreground transition-colors">{t("Contact", "اتصل بنا")}</a>
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-muted rounded-full transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button 
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="text-xs font-semibold tracking-widest uppercase hover:text-muted-foreground transition-colors"
          >
            {lang === "en" ? "العربية" : "EN"}
          </button>
        </div>
      </header>
      <main className="flex-1">
        {children}
      </main>
      <footer className="p-12 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
        <div>&copy; {new Date().getFullYear()} ArchHive. {t("All rights reserved.", "جميع الحقوق محفوظة.")}</div>
        <div className="flex gap-4">
          <a href="/testimonials" className="hover:text-foreground">{t("Testimonials", "آراء العملاء")}</a>
          {settings?.socialLinks?.instagram && <a href={settings.socialLinks.instagram} target="_blank" rel="noreferrer" className="hover:text-foreground">Instagram</a>}
          {settings?.socialLinks?.linkedin && <a href={settings.socialLinks.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a>}
        </div>
      </footer>
      
      {settings?.whatsappNumber && (
        <a
          href={`https://wa.me/${settings.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
          aria-label="Contact on WhatsApp"
        >
          <FaWhatsapp size={24} />
        </a>
      )}
    </div>
  );
}

function Router() {
  return (
    <Switch>
      {/* Admin Routes */}
      <Route path="/admin-login" component={AdminLogin} />
      <Route path="/admin" component={() => <ProtectedRoute component={AdminDashboard} />} />
      <Route path="/admin/settings" component={() => <ProtectedRoute component={AdminSettings} />} />
      <Route path="/admin/seo" component={() => <ProtectedRoute component={AdminSeo} />} />
      <Route path="/admin/services" component={() => <ProtectedRoute component={AdminServices} />} />
      <Route path="/admin/projects" component={() => <ProtectedRoute component={AdminProjects} />} />
      <Route path="/admin/testimonials" component={() => <ProtectedRoute component={AdminTestimonials} />} />
      <Route path="/admin/messages" component={() => <ProtectedRoute component={AdminMessages} />} />
      <Route path="/admin/change-password" component={() => <ProtectedRoute component={AdminChangePassword} />} />

      {/* Public Routes */}
      <Route path="/">
        <PublicLayout><Home /></PublicLayout>
      </Route>
      <Route path="/about">
        <PublicLayout><About /></PublicLayout>
      </Route>
      <Route path="/services">
        <PublicLayout><Services /></PublicLayout>
      </Route>
      <Route path="/portfolio">
        <PublicLayout><Portfolio /></PublicLayout>
      </Route>
      <Route path="/portfolio/:slug">
        {(params) => (
          <PublicLayout>
            <ProjectDetail slug={params.slug} />
          </PublicLayout>
        )}
      </Route>
      <Route path="/testimonials">
        <PublicLayout><Testimonials /></PublicLayout>
      </Route>
      <Route path="/contact">
        <PublicLayout><Contact /></PublicLayout>
      </Route>
      <Route>
        <PublicLayout><NotFound /></PublicLayout>
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </TooltipProvider>
        </QueryClientProvider>
      </HelmetProvider>
    </LanguageProvider>
  );
}

