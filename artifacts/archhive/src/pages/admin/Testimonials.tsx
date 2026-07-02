import { useListTestimonials, useCreateTestimonial, useUpdateTestimonial, useDeleteTestimonial } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { Plus, Pencil, Trash2, Star, User } from "lucide-react";
import { useFileUpload } from "@/hooks/use-file-upload";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function AdminTestimonials() {
  const { data: testimonials, refetch } = useListTestimonials();
  const createTestimonial = useCreateTestimonial();
  const updateTestimonial = useUpdateTestimonial();
  const deleteTestimonial = useDeleteTestimonial();
  const { uploadFile, isPending: isUploading } = useFileUpload();
  const { toast } = useToast();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<any>(null);

  const handleDelete = (id: number) => {
    if (confirm("Delete this testimonial?")) {
      deleteTestimonial.mutate({ id }, {
        onSuccess: () => {
          toast({ title: "Testimonial Deleted" });
          refetch();
        }
      });
    }
  };

  const handleOpenEdit = (t: any) => {
    setEditingTestimonial(t);
    setIsFormOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingTestimonial(null);
    setIsFormOpen(true);
  };

  return (
    <AdminLayout title="Client Testimonials">
      <div className="mb-8 flex justify-end">
        <Button onClick={handleOpenAdd} className="flex items-center gap-2">
          <Plus size={18} /> Add Testimonial
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials?.map((t) => (
          <Card key={t.id}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    {t.avatarUrl && <AvatarImage src={`/api/storage${t.avatarUrl}`} />}
                    <AvatarFallback><User size={20} /></AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold">{t.name}</h3>
                    <div className="flex gap-0.5 text-yellow-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={12} fill={i < t.rating ? "currentColor" : "none"} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(t)}>
                    <Pencil size={16} />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(t.id)} className="text-destructive">
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
              <div className="space-y-4 text-sm text-muted-foreground italic leading-relaxed">
                <p>"{t.textEn}"</p>
                <p dir="rtl">"{t.textAr}"</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{editingTestimonial ? "Edit Testimonial" : "Add Testimonial"}</DialogTitle>
          </DialogHeader>
          <TestimonialForm 
            testimonial={editingTestimonial}
            onSuccess={() => {
              setIsFormOpen(false);
              refetch();
            }}
            uploadFile={uploadFile}
            isUploading={isUploading}
            isSubmitting={createTestimonial.isPending || updateTestimonial.isPending}
            mutate={editingTestimonial ? (data: any) => updateTestimonial.mutateAsync({ id: editingTestimonial.id, data }) : (data: any) => createTestimonial.mutateAsync({ data })}
          />
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}

function TestimonialForm({ testimonial, onSuccess, uploadFile, isUploading, isSubmitting, mutate }: any) {
  const { toast } = useToast();
  const [avatarUrl, setAvatarUrl] = useState(testimonial?.avatarUrl || "");

  const form = useForm({
    defaultValues: testimonial || {
      name: "", textEn: "", textAr: "", rating: 5, sortOrder: 0
    }
  });

  const onSubmit = async (values: any) => {
    try {
      await mutate({ ...values, avatarUrl });
      toast({ title: testimonial ? "Updated" : "Created" });
      onSuccess();
    } catch (err) {
      toast({ title: "Operation failed", variant: "destructive" });
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const path = await uploadFile(file);
      setAvatarUrl(path);
    } catch (err) {
      toast({ title: "Upload failed", variant: "destructive" });
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
      <div className="flex items-center gap-6 mb-6">
        <Avatar className="h-20 w-20">
          {avatarUrl && <AvatarImage src={`/api/storage${avatarUrl}`} />}
          <AvatarFallback><User size={32} /></AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2">
          <label className="text-sm font-medium">Avatar Image</label>
          <Input type="file" onChange={handleAvatarUpload} disabled={isUploading} accept="image/*" />
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Client Name</label>
          <Input {...form.register("name", { required: true })} />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Rating (1-5)</label>
            <Input type="number" min="1" max="5" {...form.register("rating", { valueAsNumber: true })} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Sort Order</label>
            <Input type="number" {...form.register("sortOrder", { valueAsNumber: true })} />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Text (EN)</label>
          <Textarea {...form.register("textEn", { required: true })} rows={3} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Text (AR)</label>
          <Textarea {...form.register("textAr", { required: true })} rows={3} dir="rtl" />
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting || isUploading}>
        {isSubmitting ? "Saving..." : testimonial ? "Update" : "Create"}
      </Button>
    </form>
  );
}
