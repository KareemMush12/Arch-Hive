import { useListSeoMeta, useUpdateSeoMeta } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminSeo() {
  const { data: seoList, refetch } = useListSeoMeta();
  const updateSeo = useUpdateSeoMeta();
  const { toast } = useToast();

  const handleUpdate = (page: string, values: any) => {
    updateSeo.mutate({ page, data: values }, {
      onSuccess: () => {
        toast({ title: "SEO Updated", description: `SEO meta for ${page} has been updated.` });
        refetch();
      },
      onError: () => {
        toast({ title: "Update Failed", description: "Failed to update SEO meta.", variant: "destructive" });
      }
    });
  };

  return (
    <AdminLayout title="SEO Metadata">
      <div className="space-y-8">
        {seoList?.map((seo) => (
          <SeoForm key={seo.page} seo={seo} onUpdate={(values) => handleUpdate(seo.page, values)} isSubmitting={updateSeo.isPending} />
        ))}
      </div>
    </AdminLayout>
  );
}

function SeoForm({ seo, onUpdate, isSubmitting }: { seo: any; onUpdate: (values: any) => void; isSubmitting: boolean }) {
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
                <label className="text-sm font-medium">Title (EN)</label>
                <Input {...form.register("titleEn")} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description (EN)</label>
                <Textarea {...form.register("descriptionEn")} />
              </div>
            </TabsContent>
            <TabsContent value="ar" className="space-y-4 pt-4" dir="rtl">
              <div className="space-y-2">
                <label className="text-sm font-medium">العنوان (AR)</label>
                <Input {...form.register("titleAr")} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">الوصف (AR)</label>
                <Textarea {...form.register("descriptionAr")} />
              </div>
            </TabsContent>
          </Tabs>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
