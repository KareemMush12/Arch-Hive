import { useLanguage } from "@/hooks/use-language";
import { useListServices } from "@workspace/api-client-react";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";

export default function Services() {
  const { t, lang } = useLanguage();
  const { data: services, isLoading } = useListServices();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-24 md:px-12">
      <SEO pageKey="services" />
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-16 text-center"
      >
        {t("Our Services", "خدماتنا")}
      </motion.h1>
      
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 bg-muted animate-pulse rounded-sm"></div>
          ))}
        </div>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services?.map(service => (
            <motion.div 
              key={service.id} 
              variants={itemVariants}
              className="p-10 border bg-card hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="text-4xl mb-8 text-muted-foreground group-hover:text-primary transition-colors">
                <i className={service.icon || "lucide-building"} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">
                {lang === 'en' ? service.titleEn : service.titleAr}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {lang === 'en' ? service.descriptionEn : service.descriptionAr}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

