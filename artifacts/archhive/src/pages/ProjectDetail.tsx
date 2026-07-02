import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { useGetProject } from "@workspace/api-client-react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FaWhatsapp, FaTwitter, FaFacebook, FaLink } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";

export default function ProjectDetail({ slug }: { slug: string }) {
  const { t, lang } = useLanguage();
  const { data: project, isLoading } = useGetProject(slug);
  const { toast } = useToast();
  const [beforeAfterValue, setBeforeAfterValue] = useState(50);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 md:px-12 animate-pulse">
        <div className="h-96 bg-muted mb-12"></div>
        <div className="h-12 w-1/2 bg-muted mb-6"></div>
        <div className="h-4 w-full bg-muted mb-2"></div>
        <div className="h-4 w-full bg-muted mb-2"></div>
        <div className="h-4 w-3/4 bg-muted mb-12"></div>
      </div>
    );
  }

  if (!project) return <div className="py-24 text-center">{t("Project not found.", "المشروع غير موجود.")}</div>;

  const shareUrl = window.location.href;

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast({ title: t("Link Copied", "تم نسخ الرابط") });
  };

  return (
    <div className="w-full">
      <SEO pageKey="portfolio" projectSlug={slug} />
      
      {/* Hero Image */}
      <section className="relative h-[60vh] overflow-hidden">
        {project.coverImageUrl && (
          <img 
            src={`/api/storage${project.coverImageUrl}`} 
            alt={lang === 'en' ? project.titleEn : project.titleAr}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute bottom-12 left-6 md:left-12 text-white">
          <p className="text-sm tracking-widest uppercase mb-2">{project.category}</p>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">
            {lang === 'en' ? project.titleEn : project.titleAr}
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-2xl font-serif font-bold mb-6">{t("The Vision", "الرؤية")}</h2>
              <p className="text-lg leading-relaxed text-muted-foreground whitespace-pre-wrap">
                {lang === 'en' ? project.descriptionEn : project.descriptionAr}
              </p>
            </div>

            {project.problemEn && (
              <div>
                <h3 className="text-xl font-serif font-bold mb-4">{t("The Challenge", "التحدي")}</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {lang === 'en' ? project.problemEn : project.problemAr}
                </p>
              </div>
            )}

            {project.solutionEn && (
              <div>
                <h3 className="text-xl font-serif font-bold mb-4">{t("The Solution", "الحل")}</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {lang === 'en' ? project.solutionEn : project.solutionAr}
                </p>
              </div>
            )}

            {/* Gallery */}
            {project.images && project.images.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-12">
                {project.images.map((imgUrl, i) => (
                  <div key={i} className="aspect-[4/3] overflow-hidden bg-muted">
                    <img 
                      src={`/api/storage${imgUrl}`} 
                      alt="" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Before/After Comparison */}
            {project.beforeImages && project.beforeImages.length > 0 && (
              <div className="pt-12 space-y-12">
                <h2 className="text-2xl font-serif font-bold text-center mb-8">{t("Before & After", "قبل وبعد")}</h2>
                {project.beforeImages.map((beforeImgUrl, i) => {
                  const afterImgUrl = project.afterImages?.[i];
                  if (!afterImgUrl) return null;
                  return (
                    <div key={i} className="space-y-4">
                      <div className="relative aspect-video overflow-hidden bg-muted select-none group">
                        <img 
                          src={`/api/storage${afterImgUrl}`} 
                          alt="After" 
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div 
                          className="absolute inset-0 w-full h-full overflow-hidden border-r-2 border-white z-10"
                          style={{ width: `${beforeAfterValue}%` }}
                        >
                          <img 
                            src={`/api/storage${beforeImgUrl}`} 
                            alt="Before" 
                            className="absolute inset-0 w-[100vw] lg:w-[calc(100vw-3rem)] max-w-[75rem] h-full object-cover"
                            style={{ width: `calc(75rem * (100 / ${beforeAfterValue}))` }}
                          />
                          <div className="absolute top-4 left-4 bg-black/50 text-white px-2 py-1 text-xs uppercase tracking-tighter">
                            {t("Before", "قبل")}
                          </div>
                        </div>
                        <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 text-xs uppercase tracking-tighter">
                          {t("After", "بعد")}
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={beforeAfterValue}
                          onChange={(e) => setBeforeAfterValue(Number(e.target.value))}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                        />
                        <div 
                          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full shadow-lg z-20 flex items-center justify-center pointer-events-none"
                          style={{ left: `${beforeAfterValue}%` }}
                        >
                          <div className="flex gap-1">
                            <div className="w-1 h-3 bg-slate-300 rounded-full"></div>
                            <div className="w-1 h-3 bg-slate-300 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-12">
            <div className="bg-card p-8 border space-y-6">
              <h3 className="text-lg font-serif font-bold uppercase tracking-widest">{t("Details", "التفاصيل")}</h3>
              <Separator />
              <div className="space-y-4">
                {project.location && (
                  <div>
                    <span className="block text-xs uppercase text-muted-foreground tracking-tighter">{t("Location", "الموقع")}</span>
                    <span className="font-medium">{project.location}</span>
                  </div>
                )}
                {project.area && (
                  <div>
                    <span className="block text-xs uppercase text-muted-foreground tracking-tighter">{t("Area", "المساحة")}</span>
                    <span className="font-medium">{project.area}</span>
                  </div>
                )}
                {project.duration && (
                  <div>
                    <span className="block text-xs uppercase text-muted-foreground tracking-tighter">{t("Duration", "المدة")}</span>
                    <span className="font-medium">{project.duration}</span>
                  </div>
                )}
                {(project.roleEn || project.roleAr) && (
                  <div>
                    <span className="block text-xs uppercase text-muted-foreground tracking-tighter">{t("Role", "الدور")}</span>
                    <span className="font-medium">{lang === 'en' ? project.roleEn : project.roleAr}</span>
                  </div>
                )}
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <span className="block text-xs uppercase text-muted-foreground tracking-tighter">{t("Share", "مشاركة")}</span>
                <div className="flex gap-4">
                  <Button variant="outline" size="icon" onClick={copyLink} title={t("Copy Link", "نسخ الرابط")}>
                    <FaLink size={16} />
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer">
                      <FaWhatsapp size={16} />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer">
                      <FaTwitter size={16} />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer">
                      <FaFacebook size={16} />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
