import React, { createContext, useContext, useState, useEffect } from "react";

type AdminLanguage = "en" | "ar";

interface AdminLanguageContextType {
  lang: AdminLanguage;
  setLang: (lang: AdminLanguage) => void;
  t: (en: string, ar: string) => string;
  dir: "ltr" | "rtl";
}

const AdminLanguageContext = createContext<AdminLanguageContextType | undefined>(undefined);

export function AdminLanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<AdminLanguage>(() => {
    return (localStorage.getItem("adminLang") as AdminLanguage) || "en";
  });

  useEffect(() => {
    localStorage.setItem("adminLang", lang);
  }, [lang]);

  const t = (en: string, ar: string) => (lang === "en" ? en : ar);
  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  return (
    <AdminLanguageContext.Provider value={{ lang, setLang, t, dir }}>
      {children}
    </AdminLanguageContext.Provider>
  );
}

export function useAdminLanguage() {
  const context = useContext(AdminLanguageContext);
  if (!context) throw new Error("useAdminLanguage must be used within AdminLanguageProvider");
  return context;
}
