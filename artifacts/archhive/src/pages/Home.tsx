import { useLanguage } from "@/hooks/use-language";
import { useGetSettings, useListFeaturedProjects } from "@workspace/api-client-react";
import { SEO } from "@/components/SEO";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Link } from "wouter";

function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      if (start === end) {
        setCount(end);
        return;
      }

      const totalMiliseconds = duration * 1000;
      const incrementTime = totalMiliseconds / end;

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
    return undefined;
  }, [value, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

export default function Home() {
  const { t, lang } = useLanguage();
  const { data: settings } = useGetSettings();
  const { data: featuredProjects } = useListFeaturedProjects();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="w-full flex flex-col">
      <SEO pageKey="home" />
      
      {/* Hero Section */}
      <section className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden bg-muted">
        {settings?.heroType === 'video' && settings.heroVideoUrl ? (
          <video 
            src={`/api/storage${settings.heroVideoUrl}`} 
            autoPlay 
            muted 
            loop 
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <img 
            src={settings?.heroImageUrl ? `/api/storage${settings.heroImageUrl}` : "/hero-image.png"} 
            alt="Architectural Hero" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div 
          className="absolute inset-0 bg-black mix-blend-multiply" 
          style={{ opacity: (settings?.heroOverlayOpacity || 40) / 100 }}
        ></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight">
            {settings ? (lang === 'en' ? settings.titleEn : settings.titleAr) : t("Crafting Spaces of Enduring Calm", "صياغة مساحات ذات هدوء دائم")}
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl font-light mb-10">
            {settings ? (lang === 'en' ? settings.taglineEn : settings.taglineAr) : t("Minimalist architectural design tailored for modern living.", "تصميم معماري مبسط مصمم للمعيشة الحديثة.")}
          </p>
          <Link href="/portfolio" className="bg-white text-black px-8 py-4 font-medium tracking-wide uppercase text-sm hover:bg-white/90 transition-colors">
            {t("View Portfolio", "شاهد أعمالنا")}
          </Link>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 md:px-12 bg-background border-b border-border/50">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
        >
          <motion.div variants={itemVariants}>
            <div className="text-6xl font-serif mb-3">
              <Counter value={settings?.projectsCount || 120} />+
            </div>
            <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-medium">
              {t("Completed Projects", "مشاريع مكتملة")}
            </div>
          </motion.div>
          <motion.div variants={itemVariants}>
            <div className="text-6xl font-serif mb-3">
              <Counter value={settings?.yearsExperience || 15} />
            </div>
            <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-medium">
              {t("Years Experience", "سنوات الخبرة")}
            </div>
          </motion.div>
          <motion.div variants={itemVariants}>
            <div className="text-6xl font-serif mb-3">
              <Counter value={settings?.clientsCount || 95} />%
            </div>
            <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-medium">
              {t("Client Satisfaction", "رضا العملاء")}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Projects */}
      {featuredProjects && featuredProjects.length > 0 && (
        <section className="py-24 px-6 md:px-12 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex justify-between items-end mb-12"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">{t("Featured Works", "أعمال مميزة")}</h2>
                <div className="w-20 h-1 bg-primary"></div>
              </div>
              <Link href="/portfolio" className="text-sm font-bold uppercase tracking-widest hover:text-muted-foreground transition-colors border-b border-foreground pb-1">
                {t("View All", "عرض الكل")}
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {featuredProjects.map((project, i) => (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={`/portfolio/${project.slug}`} className="group block">
                    <div className="aspect-[16/10] overflow-hidden bg-background mb-6 relative">
                      {project.coverImageUrl && (
                        <img 
                          src={`/api/storage${project.coverImageUrl}`} 
                          alt="" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      )}
                    </div>
                    <h3 className="text-2xl font-serif font-bold group-hover:text-muted-foreground transition-colors">
                      {lang === 'en' ? project.titleEn : project.titleAr}
                    </h3>
                    <p className="text-sm uppercase tracking-widest text-muted-foreground mt-2">
                      {project.category}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Philosophy Section */}
      <section className="py-32 px-6 md:px-12 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-muted-foreground mb-8">
              {t("Our Philosophy", "فلسفتنا")}
            </h2>
            <blockquote className="text-3xl md:text-5xl font-serif leading-tight mb-12">
              {settings ? (lang === 'en' ? settings.philosophyEn : settings.philosophyAr) : t("Architecture is not about buildings, but about how we live within them.", "الهندسة المعمارية لا تتعلق بالمباني، بل بكيفية عيشنا داخلها.")}
            </blockquote>
            <div className="flex justify-center">
              <div className="w-12 h-px bg-border"></div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
