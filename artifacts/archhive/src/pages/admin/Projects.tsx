import { useListProjects, useCreateProject, useUpdateProject, useDeleteProject } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { Plus, Pencil, Trash2, Image as ImageIcon, X } from "lucide-react";
import { useFileUpload } from "@/hooks/use-file-upload";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAdminLanguage } from "@/hooks/use-admin-language";

export default function AdminProjects() {
  const { data: projects, refetch } = useListProjects({});
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();
  const { uploadFile, isPending: isUploading } = useFileUpload();
  const { toast } = useToast();
  const { t } = useAdminLanguage();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);

  const handleDelete = (id: number) => {
    if (confirm(t("Delete this project?", "هل تريد حذف هذا المشروع؟"))) {
      deleteProject.mutate({ id }, {
        onSuccess: () => {
          toast({ title: t("Project Deleted", "تم حذف المشروع") });
          refetch();
        }
      });
    }
  };

  const handleOpenEdit = (project: any) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingProject(null);
    setIsFormOpen(true);
  };

  return (
    <AdminLayout title={{ en: "Projects Portfolio", ar: "معرض المشاريع" }}>
      <div className="mb-8 flex justify-end">
        <Button onClick={handleOpenAdd} className="flex items-center gap-2">
          <Plus size={18} /> {t("Add Project", "إضافة مشروع")}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects?.map((project) => (
          <Card key={project.id} className="overflow-hidden group">
            <div className="aspect-video bg-muted relative overflow-hidden">
              {project.coverImageUrl ? (
                <img src={`/api/storage${project.coverImageUrl}`} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  <ImageIcon size={32} />
                </div>
              )}
              {project.featured && (
                <div className="absolute top-2 end-2 bg-primary text-primary-foreground text-[10px] uppercase font-bold px-2 py-1 rounded">
                  {t("Featured", "مميز")}
                </div>
              )}
            </div>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold truncate max-w-[200px]">{project.titleEn}</h3>
                  <p className="text-xs text-muted-foreground">{project.category}</p>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(project)}>
                    <Pencil size={14} />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(project.id)} className="text-destructive">
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProject ? t("Edit Project", "تعديل المشروع") : t("Add New Project", "إضافة مشروع جديد")}</DialogTitle>
          </DialogHeader>
          <ProjectForm 
            project={editingProject} 
            onSuccess={() => {
              setIsFormOpen(false);
              refetch();
            }}
            uploadFile={uploadFile}
            isUploading={isUploading}
            isSubmitting={createProject.isPending || updateProject.isPending}
            mutate={editingProject ? (data: any) => updateProject.mutateAsync({ id: editingProject.id, data }) : (data: any) => createProject.mutateAsync({ data })}
          />
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}

function ProjectForm({ project, onSuccess, uploadFile, isUploading, isSubmitting, mutate }: any) {
  const { toast } = useToast();
  const { t } = useAdminLanguage();
  const [coverUrl, setCoverUrl] = useState(project?.coverImageUrl || "");
  const [gallery, setGallery] = useState<any[]>(project?.images || []);
  const [beforeImages, setBeforeImages] = useState<any[]>(project?.beforeImages || []);
  const [afterImages, setAfterImages] = useState<any[]>(project?.afterImages || []);

  const form = useForm({
    defaultValues: project || {
      titleEn: "", titleAr: "",
      descriptionEn: "", descriptionAr: "",
      problemEn: "", problemAr: "",
      solutionEn: "", solutionAr: "",
      category: "", location: "", area: "", duration: "", role: "",
      featured: false, sortOrder: 0
    }
  });

  const onSubmit = async (values: any) => {
    try {
      await mutate({
        ...values,
        coverImageUrl: coverUrl,
        images: gallery,
        beforeImages,
        afterImages
      });
      toast({ title: project ? t("Project Updated", "تم تحديث المشروع") : t("Project Created", "تم إنشاء المشروع") });
      onSuccess();
    } catch (err) {
      toast({ title: t("Operation failed", "فشلت العملية"), variant: "destructive" });
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: string, index?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const path = await uploadFile(file);
      if (target === "cover") setCoverUrl(path);
      else if (target === "gallery") setGallery([...gallery, { url: path }]);
      else if (target === "before") {
        const newBefore = [...beforeImages];
        newBefore[index!] = { url: path };
        setBeforeImages(newBefore);
      }
      else if (target === "after") {
        const newAfter = [...afterImages];
        newAfter[index!] = { url: path };
        setAfterImages(newAfter);
      }
    } catch (err) {
      toast({ title: t("Upload failed", "فشل الرفع"), variant: "destructive" });
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Tabs defaultValue="en">
            <TabsList>
              <TabsTrigger value="en">English</TabsTrigger>
              <TabsTrigger value="ar">العربية</TabsTrigger>
            </TabsList>
            <TabsContent value="en" className="space-y-4 pt-4">
              <Input {...form.register("titleEn")} placeholder={t("Project Title", "عنوان المشروع")} />
              <Textarea {...form.register("descriptionEn")} placeholder={t("Description", "الوصف")} rows={4} />
              <Textarea {...form.register("problemEn")} placeholder={t("The Challenge", "التحدي")} rows={3} />
              <Textarea {...form.register("solutionEn")} placeholder={t("The Solution", "الحل")} rows={3} />
            </TabsContent>
            <TabsContent value="ar" className="space-y-4 pt-4" dir="rtl">
              <Input {...form.register("titleAr")} placeholder="عنوان المشروع" />
              <Textarea {...form.register("descriptionAr")} placeholder="الوصف" rows={4} />
              <Textarea {...form.register("problemAr")} placeholder="التحدي" rows={3} />
              <Textarea {...form.register("solutionAr")} placeholder="الحل" rows={3} />
            </TabsContent>
          </Tabs>

          <div className="grid grid-cols-2 gap-4">
            <Input {...form.register("category")} placeholder={t("Category (e.g. Residential)", "التصنيف (مثال: سكني)")} />
            <Input {...form.register("location")} placeholder={t("Location", "الموقع")} />
            <Input {...form.register("area")} placeholder={t("Area", "المساحة")} />
            <Input {...form.register("duration")} placeholder={t("Duration", "المدة")} />
            <Input {...form.register("role")} placeholder={t("Role", "الدور")} />
            <Input type="number" {...form.register("sortOrder", { valueAsNumber: true })} placeholder={t("Sort Order", "ترتيب العرض")} />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" {...form.register("featured")} id="featured" />
            <label htmlFor="featured" className="text-sm font-medium">{t("Featured Project", "مشروع مميز")}</label>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">{t("Cover Image", "الصورة الرئيسية")}</label>
            {coverUrl && <img src={`/api/storage${coverUrl}`} className="aspect-video object-cover rounded" alt="" />}
            <Input type="file" onChange={(e) => handleUpload(e, "cover")} disabled={isUploading} accept="image/*" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">{t("Gallery Images", "صور المعرض")}</label>
            <div className="grid grid-cols-3 gap-2 mb-2">
              {gallery.map((img, i) => (
                <div key={i} className="aspect-square relative group">
                  <img src={`/api/storage${img.url}`} className="w-full h-full object-cover rounded" alt="" />
                  <button 
                    type="button" 
                    onClick={() => setGallery(gallery.filter((_, idx) => idx !== i))}
                    className="absolute top-1 end-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100"
                  >
                    <X size={10} />
                  </button>
                </div>
              ))}
            </div>
            <Input type="file" onChange={(e) => handleUpload(e, "gallery")} disabled={isUploading} accept="image/*" />
          </div>

          <div className="space-y-4 pt-4 border-t">
            <label className="text-sm font-medium">{t("Before & After Comparisons", "مقارنات قبل وبعد")}</label>
            {[0].map((idx) => (
              <div key={idx} className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase text-muted-foreground">{t("Before", "قبل")} {idx + 1}</label>
                  {beforeImages[idx] && <img src={`/api/storage${beforeImages[idx].url}`} className="aspect-video object-cover rounded" alt="" />}
                  <Input type="file" onChange={(e) => handleUpload(e, "before", idx)} disabled={isUploading} accept="image/*" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase text-muted-foreground">{t("After", "بعد")} {idx + 1}</label>
                  {afterImages[idx] && <img src={`/api/storage${afterImages[idx].url}`} className="aspect-video object-cover rounded" alt="" />}
                  <Input type="file" onChange={(e) => handleUpload(e, "after", idx)} disabled={isUploading} accept="image/*" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting || isUploading}>
        {isSubmitting ? t("Saving...", "جاري الحفظ...") : project ? t("Update Project", "تحديث المشروع") : t("Create Project", "إنشاء المشروع")}
      </Button>
    </form>
  );
}
