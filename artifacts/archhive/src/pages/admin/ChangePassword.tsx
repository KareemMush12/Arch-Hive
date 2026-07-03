import { useChangePassword } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAdminLanguage } from "@/hooks/use-admin-language";

const schema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export default function AdminChangePassword() {
  const changePassword = useChangePassword();
  const { toast } = useToast();
  const { t } = useAdminLanguage();
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const onSubmit = (values: z.infer<typeof schema>) => {
    changePassword.mutate({ 
      data: { 
        currentPassword: values.currentPassword, 
        newPassword: values.newPassword 
      } 
    }, {
      onSuccess: () => {
        toast({ title: t("Password Changed", "تم تغيير كلمة المرور"), description: t("Your admin password has been updated.", "تم تحديث كلمة مرور المشرف الخاصة بك.") });
        form.reset();
      },
      onError: (err: any) => {
        toast({ 
          title: t("Change Failed", "فشل التغيير"), 
          description: err.data?.error || t("Failed to change password. Check your current password.", "فشل تغيير كلمة المرور. تحقق من كلمة المرور الحالية."), 
          variant: "destructive" 
        });
      }
    });
  };

  return (
    <AdminLayout title={{ en: "Security Settings", ar: "إعدادات الأمان" }}>
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>{t("Change Admin Password", "تغيير كلمة مرور المشرف")}</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="currentPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Current Password", "كلمة المرور الحالية")}</FormLabel>
                    <FormControl><Input type="password" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("New Password", "كلمة المرور الجديدة")}</FormLabel>
                    <FormControl><Input type="password" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("Confirm New Password", "تأكيد كلمة المرور الجديدة")}</FormLabel>
                    <FormControl><Input type="password" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={changePassword.isPending}>
                {changePassword.isPending ? t("Updating...", "جاري التحديث...") : t("Update Password", "تحديث كلمة المرور")}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
