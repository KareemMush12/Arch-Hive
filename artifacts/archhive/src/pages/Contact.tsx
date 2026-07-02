import { useLanguage } from "@/hooks/use-language";
import { useCreateContactMessage, useGetSettings } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const { t, lang } = useLanguage();
  const { data: settings } = useGetSettings();
  const createMessage = useCreateContactMessage();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = (values: z.infer<typeof contactSchema>) => {
    createMessage.mutate({ data: values }, {
      onSuccess: () => {
        toast({ title: t("Message Sent", "تم إرسال الرسالة"), description: t("We will get back to you soon.", "سنتواصل معك قريباً.") });
        form.reset();
      },
      onError: () => {
        toast({ title: t("Error", "خطأ"), description: t("Failed to send message.", "فشل إرسال الرسالة."), variant: "destructive" });
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-24 md:px-12">
      <SEO pageKey="contact" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-8">
            {t("Get in Touch", "اتصل بنا")}
          </h1>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            {t("We are currently accepting new projects. Reach out to discuss your vision.", "نحن نقبل حالياً مشاريع جديدة. تواصل معنا لمناقشة رؤيتك.")}
          </p>

          <div className="space-y-8 text-muted-foreground">
            {settings?.contactEmail && (
              <div>
                <strong className="block text-foreground font-serif uppercase tracking-[0.2em] text-xs mb-2">{t("Email", "البريد الإلكتروني")}</strong>
                <a href={`mailto:${settings.contactEmail}`} className="text-xl hover:text-primary transition-colors font-serif">{settings.contactEmail}</a>
              </div>
            )}
            {settings?.contactPhone && (
              <div>
                <strong className="block text-foreground font-serif uppercase tracking-[0.2em] text-xs mb-2">{t("Phone", "الهاتف")}</strong>
                <a href={`tel:${settings.contactPhone}`} className="text-xl hover:text-primary transition-colors font-serif" dir="ltr">{settings.contactPhone}</a>
              </div>
            )}
            {settings?.contactAddress && (
              <div>
                <strong className="block text-foreground font-serif uppercase tracking-[0.2em] text-xs mb-2">{t("Address", "العنوان")}</strong>
                <address className="not-italic text-lg">{settings.contactAddress}</address>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-card p-10 border shadow-sm"
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="uppercase tracking-widest text-xs font-bold">{t("Name", "الاسم")}</FormLabel>
                    <FormControl><Input placeholder={t("Your name", "اسمك")} className="rounded-none border-t-0 border-l-0 border-r-0 px-0 focus-visible:ring-0" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="uppercase tracking-widest text-xs font-bold">{t("Email", "البريد الإلكتروني")}</FormLabel>
                    <FormControl><Input placeholder={t("Your email", "بريدك الإلكتروني")} className="rounded-none border-t-0 border-l-0 border-r-0 px-0 focus-visible:ring-0" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="uppercase tracking-widest text-xs font-bold">{t("Message", "الرسالة")}</FormLabel>
                    <FormControl><Textarea placeholder={t("How can we help?", "كيف يمكننا المساعدة؟")} className="min-h-[150px] rounded-none border-t-0 border-l-0 border-r-0 px-0 focus-visible:ring-0 resize-none" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full h-12 rounded-none uppercase tracking-[0.2em] text-xs font-bold" disabled={createMessage.isPending}>
                {createMessage.isPending ? t("Sending...", "جاري الإرسال...") : t("Send Message", "إرسال الرسالة")}
              </Button>
            </form>
          </Form>
        </motion.div>
      </div>
    </div>
  );
}
