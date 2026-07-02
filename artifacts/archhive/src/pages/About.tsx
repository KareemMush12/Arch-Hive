import { useLanguage } from "@/hooks/use-language";
import { useGetSettings } from "@workspace/api-client-react";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";

export default function About() {
  const { t, lang } = useLanguage();
  const { data: settings } = useGetSettings();

  return (
    <div className="max-w-6xl mx-auto px-6 py-24 md:px-12">
      <SEO pageKey="about" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img src="/profile.png" alt="Architect" className="w-full aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-700" />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight">{t("About the Architect", "نبذة عن المهندس")}</h1>
          <div className="prose prose-lg dark:prose-invert">
            <p className="text-muted-foreground leading-relaxed">
              {settings ? (lang === 'en' ? settings.aboutEn : settings.aboutAr) : t("Placeholder bio for the architect. With over a decade of experience, we specialize in creating timeless, sustainable spaces.", "نبذة عن المهندس. مع أكثر من عقد من الخبرة، نحن متخصصون في خلق مساحات خالدة ومستدامة.")}
            </p>
          </div>
          
          {settings && (
            <div className="mt-8">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">
                {t("Our Philosophy", "فلسفتنا")}
              </h2>
              <p className="text-xl font-serif italic text-foreground">
                {lang === 'en' ? settings.philosophyEn : settings.philosophyAr}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

