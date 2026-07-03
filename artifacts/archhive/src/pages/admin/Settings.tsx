import { useGetSettings, useUpdateSettings } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFileUpload } from "@/hooks/use-file-upload";
import { useState } from "react";
import { useAdminLanguage } from "@/hooks/use-admin-language";

export default function AdminSettings() {
  const { data: settings, refetch } = useGetSettings();
  const updateSettings = useUpdateSettings();
  const { uploadFile, isPending: isUploading } = useFileUpload();
  const { toast } = useToast();
  const { t } = useAdminLanguage();
  const [, setLogoPreview] = useState<string | null>(null);

  const form = useForm({
    values: settings ? {
      nameEn: settings.nameEn,
      nameAr: settings.nameAr,
      titleEn: settings.titleEn,
      titleAr: settings.titleAr,
      taglineEn: settings.taglineEn,
      taglineAr: settings.taglineAr,
      aboutEn: settings.aboutEn,
      aboutAr: settings.aboutAr,
      philosophyEn: settings.philosophyEn,
      philosophyAr: settings.philosophyAr,
      projectsCount: settings.projectsCount,
      yearsExperience: settings.yearsExperience,
      clientsCount: settings.clientsCount,
      contactEmail: settings.contactEmail,
      contactPhone: settings.contactPhone,
      contactAddress: settings.contactAddress,
      whatsappNumber: settings.whatsappNumber,
      gaTrackingId: settings.gaTrackingId,
      socialLinks: settings.socialLinks,
      heroType: settings.heroType,
      heroOverlayOpacity: settings.heroOverlayOpacity,
      defaultLanguage: settings.defaultLanguage,
    } : {}
  });

  const onSubmit = async (values: any) => {
    updateSettings.mutate({ data: values }, {
      onSuccess: () => {
        toast({ title: t("Settings Saved", "تم حفظ الإعدادات") });
        refetch();
      }
    });
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const objectPath = await uploadFile(file);
      updateSettings.mutate({ data: { logoUrl: objectPath } }, {
        onSuccess: () => {
          toast({ title: t("Logo Updated", "تم تحديث الشعار") });
          refetch();
        }
      });
    } catch (err) {
      toast({ title: t("Upload Failed", "فشل الرفع"), variant: "destructive" });
    }
  };

  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const objectPath = await uploadFile(file);
      updateSettings.mutate({ 
        data: type === 'image' ? { heroImageUrl: objectPath } : { heroVideoUrl: objectPath } 
      }, {
        onSuccess: () => {
          toast({ title: type === 'image' ? t("Hero Image Updated", "تم تحديث صورة الهيرو") : t("Hero Video Updated", "تم تحديث فيديو الهيرو") });
          refetch();
        }
      });
    } catch (err) {
      toast({ title: t("Upload Failed", "فشل الرفع"), variant: "destructive" });
    }
  };

  if (!settings) return null;

  return (
    <AdminLayout title={{ en: "Site Settings", ar: "إعدادات الموقع" }}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader><CardTitle>{t("Identity & Content", "الهوية والمحتوى")}</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <Tabs defaultValue="en">
                  <TabsList>
                    <TabsTrigger value="en">English</TabsTrigger>
                    <TabsTrigger value="ar">العربية</TabsTrigger>
                  </TabsList>
                  <TabsContent value="en" className="space-y-4 pt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">{t("Site Name", "اسم الموقع")}</label>
                        <Input {...form.register("nameEn")} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">{t("Hero Title", "عنوان الهيرو")}</label>
                        <Input {...form.register("titleEn")} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("Tagline", "الشعار اللفظي")}</label>
                      <Input {...form.register("taglineEn")} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("About Bio", "نبذة عنا")}</label>
                      <Textarea {...form.register("aboutEn")} rows={4} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">{t("Philosophy", "الفلسفة")}</label>
                      <Textarea {...form.register("philosophyEn")} rows={4} />
                    </div>
                  </TabsContent>
                  <TabsContent value="ar" className="space-y-4 pt-4" dir="rtl">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">اسم الموقع</label>
                        <Input {...form.register("nameAr")} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">عنوان الهيرو</label>
                        <Input {...form.register("titleAr")} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">الشعار اللفظي</label>
                      <Input {...form.register("taglineAr")} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">نبذة عنا</label>
                      <Textarea {...form.register("aboutAr")} rows={4} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">الفلسفة</label>
                      <Textarea {...form.register("philosophyAr")} rows={4} />
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>{t("Stats & Analytics", "الإحصائيات والتحليلات")}</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("Projects Count", "عدد المشاريع")}</label>
                  <Input type="number" {...form.register("projectsCount", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("Years Experience", "سنوات الخبرة")}</label>
                  <Input type="number" {...form.register("yearsExperience", { valueAsNumber: true })} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("Client Satisfaction %", "نسبة رضا العملاء")}</label>
                  <Input type="number" {...form.register("clientsCount", { valueAsNumber: true })} />
                </div>
                <div className="md:col-span-3 space-y-2">
                  <label className="text-sm font-medium">{t("Google Analytics ID", "معرف تحليلات جوجل")}</label>
                  <Input {...form.register("gaTrackingId")} placeholder="G-XXXXXXXXXX" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>{t("Contact Information", "معلومات التواصل")}</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("Email", "البريد الإلكتروني")}</label>
                  <Input type="email" {...form.register("contactEmail")} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("Phone", "الهاتف")}</label>
                  <Input {...form.register("contactPhone")} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("WhatsApp Number", "رقم الواتساب")}</label>
                  <Input {...form.register("whatsappNumber")} placeholder="e.g. 966500000000" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("Address", "العنوان")}</label>
                  <Input {...form.register("contactAddress")} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>{t("Social Links", "روابط التواصل الاجتماعي")}</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Instagram</label>
                  <Input {...form.register("socialLinks.instagram")} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">LinkedIn</label>
                  <Input {...form.register("socialLinks.linkedin")} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Behance</label>
                  <Input {...form.register("socialLinks.behance")} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Facebook</label>
                  <Input {...form.register("socialLinks.facebook")} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Twitter</label>
                  <Input {...form.register("socialLinks.twitter")} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card>
              <CardHeader><CardTitle>{t("General", "عام")}</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium block">{t("Default Public Site Language", "اللغة الافتراضية للموقع العام")}</label>
                  <p className="text-xs text-muted-foreground">
                    {t(
                      "The language shown to first-time visitors, before they switch it themselves.",
                      "اللغة التي تظهر للزوار عند أول زيارة، قبل أن يقوموا بتغييرها بأنفسهم."
                    )}
                  </p>
                  <select
                    {...form.register("defaultLanguage")}
                    className="w-full h-10 px-3 py-2 rounded-md border bg-background"
                  >
                    <option value="en">{t("English", "الإنجليزية")}</option>
                    <option value="ar">{t("Arabic", "العربية")}</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>{t("Visual Assets", "الأصول المرئية")}</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <label className="text-sm font-medium block">{t("Logo", "الشعار")}</label>
                  {settings.logoUrl && (
                    <img src={`/api/storage${settings.logoUrl}`} alt="Logo" className="h-12 object-contain bg-slate-100 p-2 rounded" />
                  )}
                  <Input type="file" onChange={handleLogoUpload} disabled={isUploading} accept="image/*" />
                </div>
                
                <div className="space-y-4 pt-4 border-t">
                  <label className="text-sm font-medium block">{t("Hero Configuration", "إعدادات الهيرو")}</label>
                  <div className="space-y-2">
                    <label className="text-xs uppercase text-muted-foreground">{t("Type", "النوع")}</label>
                    <select 
                      {...form.register("heroType")} 
                      className="w-full h-10 px-3 py-2 rounded-md border bg-background"
                    >
                      <option value="image">{t("Image", "صورة")}</option>
                      <option value="video">{t("Video", "فيديو")}</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase text-muted-foreground">{t("Overlay Opacity (0-100)", "شفافية التغطية (0-100)")}</label>
                    <Input type="number" {...form.register("heroOverlayOpacity", { valueAsNumber: true })} />
                  </div>
                  
                  <div className="space-y-4 pt-2">
                    <label className="text-sm font-medium block">{t("Hero Image", "صورة الهيرو")}</label>
                    {settings.heroImageUrl && (
                      <img src={`/api/storage${settings.heroImageUrl}`} alt="Hero" className="aspect-video object-cover rounded" />
                    )}
                    <Input type="file" onChange={(e) => handleHeroUpload(e, 'image')} disabled={isUploading} accept="image/*" />
                  </div>

                  <div className="space-y-4 pt-2">
                    <label className="text-sm font-medium block">{t("Hero Video", "فيديو الهيرو")}</label>
                    {settings.heroVideoUrl && (
                      <div className="text-xs text-muted-foreground truncate">{settings.heroVideoUrl}</div>
                    )}
                    <Input type="file" onChange={(e) => handleHeroUpload(e, 'video')} disabled={isUploading} accept="video/*" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="sticky top-24">
              <Button type="submit" size="lg" className="w-full" disabled={updateSettings.isPending}>
                {updateSettings.isPending ? t("Saving...", "جاري الحفظ...") : t("Save All Settings", "حفظ جميع الإعدادات")}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}
