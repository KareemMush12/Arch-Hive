import { useListContactMessages, useUpdateContactMessage, useDeleteContactMessage } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Mail, MailOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useAdminLanguage } from "@/hooks/use-admin-language";

export default function AdminMessages() {
  const { data: messages, refetch } = useListContactMessages();
  const updateMessage = useUpdateContactMessage();
  const deleteMessage = useDeleteContactMessage();
  const { toast } = useToast();
  const { t } = useAdminLanguage();

  const handleToggleRead = (id: number, currentStatus: boolean) => {
    updateMessage.mutate({ id, data: { isRead: !currentStatus } }, {
      onSuccess: () => refetch()
    });
  };

  const handleDelete = (id: number) => {
    if (confirm(t("Delete this message?", "هل تريد حذف هذه الرسالة؟"))) {
      deleteMessage.mutate({ id }, {
        onSuccess: () => {
          toast({ title: t("Message Deleted", "تم حذف الرسالة") });
          refetch();
        }
      });
    }
  };

  return (
    <AdminLayout title={{ en: "Messages", ar: "الرسائل" }}>
      <div className="space-y-4">
        {messages?.map((msg) => (
          <Card key={msg.id} className={cn("transition-colors", !msg.isRead && "bg-primary/5 border-primary/20")}>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-4 items-center">
                  <div className={cn("p-2 rounded-full", msg.isRead ? "bg-muted" : "bg-primary/10 text-primary")}>
                    {msg.isRead ? <MailOpen size={18} /> : <Mail size={18} />}
                  </div>
                  <div>
                    <h3 className="font-bold">{msg.name}</h3>
                    <p className="text-sm text-muted-foreground">{msg.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-muted-foreground">
                    {format(new Date(msg.createdAt), "MMM d, yyyy HH:mm")}
                  </span>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleToggleRead(msg.id, msg.isRead)}
                    >
                      {msg.isRead ? t("Mark Unread", "تمييز كغير مقروءة") : t("Mark Read", "تمييز كمقروءة")}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDelete(msg.id)} 
                      className="text-destructive"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </div>
              <p className="text-sm whitespace-pre-wrap ps-12 text-muted-foreground leading-relaxed">
                {msg.message}
              </p>
            </CardContent>
          </Card>
        ))}
        {!messages?.length && (
          <div className="text-center py-12 text-muted-foreground">{t("No messages found.", "لا توجد رسائل.")}</div>
        )}
      </div>
    </AdminLayout>
  );
}
