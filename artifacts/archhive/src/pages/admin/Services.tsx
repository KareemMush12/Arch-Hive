import { useListServices, useCreateService, useUpdateService, useDeleteService } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useAdminLanguage } from "@/hooks/use-admin-language";

export default function AdminServices() {
  const { data: services, refetch } = useListServices();
  const createService = useCreateService();
  const updateService = useUpdateService();
  const deleteService = useDeleteService();
  const { toast } = useToast();
  const { t } = useAdminLanguage();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleDelete = (id: number) => {
    if (confirm(t("Are you sure you want to delete this service?", "هل أنت متأكد من حذف هذه الخدمة؟"))) {
      deleteService.mutate({ id }, {
        onSuccess: () => {
          toast({ title: t("Service Deleted", "تم حذف الخدمة") });
          refetch();
        }
      });
    }
  };

  const ServiceFormFields = ({ register }: any) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">{t("Title (EN)", "العنوان (إنجليزي)")}</label>
          <Input {...register("titleEn", { required: true })} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">{t("Title (AR)", "العنوان (عربي)")}</label>
          <Input {...register("titleAr", { required: true })} dir="rtl" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">{t("Description (EN)", "الوصف (إنجليزي)")}</label>
          <Textarea {...register("descriptionEn", { required: true })} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">{t("Description (AR)", "الوصف (عربي)")}</label>
          <Textarea {...register("descriptionAr", { required: true })} dir="rtl" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">{t("Icon (Lucide name)", "الأيقونة (اسم Lucide)")}</label>
          <Input {...register("icon")} placeholder="e.g. building-2" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">{t("Sort Order", "ترتيب العرض")}</label>
          <Input type="number" {...register("sortOrder", { valueAsNumber: true })} />
        </div>
      </div>
    </div>
  );

  return (
    <AdminLayout title={{ en: "Services", ar: "الخدمات" }}>
      <div className="mb-8 flex justify-end">
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus size={18} /> {t("Add Service", "إضافة خدمة")}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{t("Add New Service", "إضافة خدمة جديدة")}</DialogTitle>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const data = Object.fromEntries(formData.entries());
              createService.mutate({ data: data as any }, {
                onSuccess: () => {
                  toast({ title: t("Service Created", "تم إنشاء الخدمة") });
                  setIsAddOpen(false);
                  refetch();
                }
              });
            }} className="space-y-6">
              <ServiceFormFields register={(name: string) => ({ name })} />
              <Button type="submit" disabled={createService.isPending} className="w-full">
                {createService.isPending ? t("Creating...", "جاري الإنشاء...") : t("Create Service", "إنشاء الخدمة")}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services?.map((service) => (
          <Card key={service.id}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-md">
                    <i className={service.icon || "lucide-building"} />
                  </div>
                  <div>
                    <h3 className="font-bold">{service.titleEn}</h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{service.titleAr}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon"><Pencil size={16} /></Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>{t("Edit Service", "تعديل الخدمة")}</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const data = Object.fromEntries(formData.entries());
                        updateService.mutate({ id: service.id, data: data as any }, {
                          onSuccess: () => {
                            toast({ title: t("Service Updated", "تم تحديث الخدمة") });
                            refetch();
                          }
                        });
                      }} className="space-y-6">
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">{t("Title (EN)", "العنوان (إنجليزي)")}</label>
                              <Input name="titleEn" defaultValue={service.titleEn} required />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">{t("Title (AR)", "العنوان (عربي)")}</label>
                              <Input name="titleAr" defaultValue={service.titleAr} required dir="rtl" />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">{t("Description (EN)", "الوصف (إنجليزي)")}</label>
                              <Textarea name="descriptionEn" defaultValue={service.descriptionEn} required />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">{t("Description (AR)", "الوصف (عربي)")}</label>
                              <Textarea name="descriptionAr" defaultValue={service.descriptionAr} required dir="rtl" />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">{t("Icon (Lucide name)", "الأيقونة (اسم Lucide)")}</label>
                              <Input name="icon" defaultValue={service.icon || ""} />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">{t("Sort Order", "ترتيب العرض")}</label>
                              <Input type="number" name="sortOrder" defaultValue={service.sortOrder} />
                            </div>
                          </div>
                        </div>
                        <Button type="submit" disabled={updateService.isPending} className="w-full">
                          {updateService.isPending ? t("Updating...", "جاري التحديث...") : t("Update Service", "تحديث الخدمة")}
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(service.id)} className="text-destructive">
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>{service.descriptionEn}</p>
                <p dir="rtl">{service.descriptionAr}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AdminLayout>
  );
}
