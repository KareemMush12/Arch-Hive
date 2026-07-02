import { useLanguage } from "@/hooks/use-language";
import { useListProjects } from "@workspace/api-client-react";
import { Link, useSearch } from "wouter";
import { SEO } from "@/components/SEO";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Portfolio() {
  const { t, lang } = useLanguage();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const activeCategory = params.get("category") || "All";
  
  const { data: projects, isLoading } = useListProjects({ 
    category: activeCategory === "All" ? undefined : activeCategory 
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ["All", "Residential", "Commercial", "Interior", "Landscape"];

  const openLightbox = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    setLightboxIndex(index);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 md:px-12">
      <SEO pageKey="portfolio" />
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-16 text-center"
      >
        {t("Selected Works", "أعمال مختارة")}
      </motion.h1>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
        {categories.map((cat) => (
          <Link 
            key={cat}
            href={cat === "All" ? "/portfolio" : `/portfolio?category=${cat}`}
            className={cn(
              "text-xs md:text-sm font-bold uppercase tracking-widest pb-2 border-b-2 transition-all",
              activeCategory === cat ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {t(cat, cat === "All" ? "الكل" : cat)}
          </Link>
        ))}
      </div>
      
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="aspect-[4/3] bg-muted animate-pulse rounded-sm"></div>
          ))}
        </div>
      ) : (
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          <AnimatePresence mode="popLayout">
            {projects?.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <Link href={`/portfolio/${project.slug}`} className="group block cursor-pointer">
                  <div className="overflow-hidden bg-muted aspect-[4/3] mb-6 relative">
                    {project.coverImageUrl ? (
                      <img 
                        src={`/api/storage${project.coverImageUrl}`} 
                        alt={project.titleEn} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onClick={(e) => openLightbox(e, idx)}
                      />
                    ) : (
                      <div className="w-full h-full bg-secondary"></div>
                    )}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white text-xs font-bold uppercase tracking-widest border border-white px-4 py-2">
                        {t("View Details", "عرض التفاصيل")}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl md:text-2xl font-serif font-bold mb-2 group-hover:text-muted-foreground transition-colors">
                        {lang === 'en' ? project.titleEn : project.titleAr}
                      </h3>
                      <p className="text-xs md:text-sm tracking-widest uppercase text-muted-foreground font-medium">
                        {project.category}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && projects && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors z-[110]"
              onClick={() => setLightboxIndex(null)}
            >
              <X size={32} />
            </button>

            <button 
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : projects.length - 1));
              }}
            >
              <ChevronLeft size={48} />
            </button>

            <button 
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev! < projects.length - 1 ? prev! + 1 : 0));
              }}
            >
              <ChevronRight size={48} />
            </button>

            <motion.div 
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-5xl max-h-[80vh] w-full h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={`/api/storage${projects[lightboxIndex].coverImageUrl}`} 
                alt="" 
                className="max-w-full max-h-full object-contain"
              />
              <div className="text-white mt-6 text-center">
                <h3 className="text-2xl font-serif">{lang === 'en' ? projects[lightboxIndex].titleEn : projects[lightboxIndex].titleAr}</h3>
                <p className="text-sm uppercase tracking-widest text-gray-400 mt-2">{projects[lightboxIndex].category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
