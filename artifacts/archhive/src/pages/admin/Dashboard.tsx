import { useGetAnalyticsSummary } from "@workspace/api-client-react";
import AdminLayout from "./AdminLayout";

export default function AdminDashboard() {
  const { data: analytics } = useGetAnalyticsSummary();

  return (
    <AdminLayout title="Dashboard Overview">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 bg-card border shadow-sm rounded-xl">
          <div className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wider">Total Pageviews</div>
          <div className="text-4xl font-serif">{analytics?.totalPageviews || 0}</div>
        </div>
      </div>

      <h2 className="text-xl font-serif font-bold mb-6 border-b pb-4">Most Viewed Projects</h2>
      <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="p-4 font-medium">Project</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium text-right">Views</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {analytics?.mostViewedProjects?.map(project => (
              <tr key={project.id} className="hover:bg-muted/30 transition-colors">
                <td className="p-4 font-medium">{project.titleEn}</td>
                <td className="p-4 text-muted-foreground">{project.category}</td>
                <td className="p-4 text-right font-medium">{project.viewCount}</td>
              </tr>
            ))}
            {!analytics?.mostViewedProjects?.length && (
              <tr><td colSpan={3} className="p-8 text-center text-muted-foreground">No projects viewed yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
