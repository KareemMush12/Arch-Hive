import { useLogin } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { setToken } from "@/lib/auth";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAdminLanguage } from "@/hooks/use-admin-language";
import { Languages } from "lucide-react";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const login = useLogin();
  const { t, lang, setLang, dir } = useAdminLanguage();
  
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const onSubmit = (values: z.infer<typeof loginSchema>) => {
    login.mutate({ data: values }, {
      onSuccess: (res) => {
        setToken(res.token);
        setLocation("/admin");
      }
    });
  };

  return (
    <div dir={dir} className="min-h-screen flex items-center justify-center bg-muted/30">
      <div className="w-full max-w-md p-8 bg-card border shadow-sm relative">
        <button
          onClick={() => setLang(lang === "en" ? "ar" : "en")}
          className="absolute top-4 end-4 p-2 hover:bg-muted rounded-full transition-colors"
          aria-label="Toggle admin language"
        >
          <Languages size={16} />
        </button>
        <h1 className="text-2xl font-serif mb-6 text-center">{t("ArchHive Admin", "لوحة تحكم ArchHive")}</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Username", "اسم المستخدم")}</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Password", "كلمة المرور")}</FormLabel>
                  <FormControl><Input type="password" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={login.isPending}>
              {login.isPending ? t("Logging in...", "جاري تسجيل الدخول...") : t("Login", "تسجيل الدخول")}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
