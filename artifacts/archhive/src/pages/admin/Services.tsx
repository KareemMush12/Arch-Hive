import { useListServices, useCreateService, useUpdateService, useDeleteService } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function AdminServices() {
  const { data: services, refetch } = useListServices();
  const createService = useCreateService();
  const updateService = useUpdateService();
  const deleteService = useDeleteService();
  const { toast } = useToast();
  const [editingService, setEditingService] = useState<any>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this service?")) {
      deleteService.mutate({ id }, {
        onSuccess: () => {
          toast({ title: "Service Deleted" });
          refetch();
        }
      });
    }
  };

  const ServiceFormFields = ({ register, errors }: any) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Title (EN)</label>
          <Input {...register("titleEn", { required: true })} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Title (AR)</label>
          <Input {...register("titleAr", { required: true })} dir="rtl" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Description (EN)</label>
          <Textarea {...register("descriptionEn", { required: true })} />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Description (AR)</label>
          <Textarea {...register("descriptionAr", { required: true })} dir="rtl" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Icon (Lucide name)</label>
          <Input {...register("icon")} placeholder="e.g. building-2" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Sort Order</label>
          <Input type="number" {...register("sortOrder", { valueAsNumber: true })} />
        </div>
      </div>
    </div>
  );

  return (
    <AdminLayout title="Services">
      <div className="mb-8 flex justify-end">
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus size={18} /> Add Service
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Service</DialogTitle>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const data = Object.fromEntries(formData.entries());
              createService.mutate({ data: data as any }, {
                onSuccess: () => {
                  toast({ title: "Service Created" });
                  setIsAddOpen(false);
                  refetch();
                }
              });
            }} className="space-y-6">
              <ServiceFormFields register={(name: string) => ({ name })} />
              <Button type="submit" disabled={createService.isPending} className="w-full">
                {createService.isPending ? "Creating..." : "Create Service"}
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
                        <DialogTitle>Edit Service</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const data = Object.fromEntries(formData.entries());
                        updateService.mutate({ id: service.id, data: data as any }, {
                          onSuccess: () => {
                            toast({ title: "Service Updated" });
                            refetch();
                          }
                        });
                      }} className="space-y-6">
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Title (EN)</label>
                              <Input name="titleEn" defaultValue={service.titleEn} required />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Title (AR)</label>
                              <Input name="titleAr" defaultValue={service.titleAr} required dir="rtl" />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Description (EN)</label>
                              <Textarea name="descriptionEn" defaultValue={service.descriptionEn} required />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Description (AR)</label>
                              <Textarea name="descriptionAr" defaultValue={service.descriptionAr} required dir="rtl" />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Icon (Lucide name)</label>
                              <Input name="icon" defaultValue={service.icon || ""} />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Sort Order</label>
                              <Input type="number" name="sortOrder" defaultValue={service.sortOrder} />
                            </div>
                          </div>
                        </div>
                        <Button type="submit" disabled={updateService.isPending} className="w-full">
                          {updateService.isPending ? "Updating..." : "Update Service"}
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
