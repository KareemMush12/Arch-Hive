import { useListSeoMeta, useUpdateSeoMeta } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAdminLanguage } from "@/hooks/use-admin-language";

export default function AdminSeo() {
  const { data: seoList, refetch } = useListSeoMeta();
  const updateSeo = useUpdateSeoMeta();
  const { toast } = useToast();
  const { t } = useAdminLanguage();

  const handleUpdate = (page: string, values: any) => {
    updateSeo.mutate({ page, data: values }, {
      onSuccess: () => {
        toast({ title: t("SEO Updated", "تم تحديث السيو"), description: t(`SEO meta for ${page} has been updated.`, `تم تحديث بيانات السيو لصفحة ${page}.`) });
        refetch();
      },
      onError: () => {
        toast({ title: t("Update Failed", "فشل التحديث"), description: t("Failed to update SEO meta.", "فشل تحديث بيانات السيو."), variant: "destructive" });
      }
    });
  };

  return (
    <AdminLayout title={{ en: "SEO Metadata", ar: "بيانات السيو" }}>
      <div className="space-y-8">
        {seoList?.map((seo) => (
          <SeoForm key={seo.page} seo={seo} onUpdate={(values) => handleUpdate(seo.page, values)} isSubmitting={updateSeo.isPending} />
        ))}
      </div>
    </AdminLayout>
  );
}

function SeoForm({ seo, onUpdate, isSubmitting }: { seo: any; onUpdate: (values: any) => void; isSubmitting: boolean }) {
  const { t } = useAdminLanguage();
  const form = useForm({
    defaultValues: {
      titleEn: seo.titleEn,
      titleAr: seo.titleAr,
      descriptionEn: seo.descriptionEn,
      descriptionAr: seo.descriptionAr,
    }
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="uppercase text-sm tracking-widest text-muted-foreground">{seo.page}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onUpdate)} className="space-y-6">
          <Tabs defaultValue="en">
            <TabsList>
              <TabsTrigger value="en">English</TabsTrigger>
              <TabsTrigger value="ar">العربية</TabsTrigger>
            </TabsList>
            <TabsContent value="en" className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("Title (EN)", "العنوان (إنجليزي)")}</label>
                <Input {...form.register("titleEn")} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">{t("Description (EN)", "الوصف (إنجليزي)")}</label>
                <Textarea {...form.register("descriptionEn")} />
              </div>
            </TabsContent>
            <TabsContent value="ar" className="space-y-4 pt-4" dir="rtl">
              <div className="space-y-2">
                <label className="text-sm font-medium">العنوان (عربي)</label>
                <Input {...form.register("titleAr")} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">الوصف (عربي)</label>
                <Textarea {...form.register("descriptionAr")} />
              </div>
            </TabsContent>
          </Tabs>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? t("Saving...", "جاري الحفظ...") : t("Save Changes", "حفظ التغييرات")}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
