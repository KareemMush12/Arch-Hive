import { useGetAnalyticsSummary } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";
import { useAdminLanguage } from "@/hooks/use-admin-language";

export default function AdminDashboard() {
  const { data: analytics } = useGetAnalyticsSummary();
  const { t } = useAdminLanguage();

  return (
    <AdminLayout title={{ en: "Dashboard Overview", ar: "نظرة عامة" }}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 bg-card border shadow-sm rounded-xl">
          <div className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wider">{t("Total Pageviews", "إجمالي المشاهدات")}</div>
          <div className="text-4xl font-serif">{analytics?.totalPageviews || 0}</div>
        </div>
      </div>

      <h2 className="text-xl font-serif font-bold mb-6 border-b pb-4">{t("Most Viewed Projects", "أكثر المشاريع مشاهدة")}</h2>
      <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-start text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-4 font-medium">{t("Project", "المشروع")}</th>
              <th className="p-4 font-medium">{t("Category", "التصنيف")}</th>
              <th className="p-4 font-medium text-end">{t("Views", "المشاهدات")}</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {analytics?.mostViewedProjects?.map(project => (
              <tr key={project.id} className="hover:bg-muted/30 transition-colors">
                <td className="p-4 font-medium">{project.titleEn}</td>
                <td className="p-4 text-muted-foreground">{project.category}</td>
                <td className="p-4 text-end font-medium">{project.viewCount}</td>
              </tr>
            ))}
            {!analytics?.mostViewedProjects?.length && (
              <tr><td colSpan={3} className="p-8 text-center text-muted-foreground">{t("No projects viewed yet.", "لا توجد مشاريع تمت مشاهدتها بعد.")}</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
