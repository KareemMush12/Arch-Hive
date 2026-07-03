import { useLanguage } from "@/hooks/use-language";
import { useGetSettings } from "@workspace/api-client-react";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { FaInstagram, FaLinkedin, FaBehance, FaFacebook, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";

export default function Contact() {
  const { t } = useLanguage();
  const { data: settings } = useGetSettings();
  const social = (settings?.socialLinks || {}) as Record<string, string | null | undefined>;

  const socialLinks = [
    { key: "instagram", url: social.instagram, Icon: FaInstagram, label: "Instagram" },
    { key: "linkedin", url: social.linkedin, Icon: FaLinkedin, label: "LinkedIn" },
    { key: "behance", url: social.behance, Icon: FaBehance, label: "Behance" },
    { key: "facebook", url: social.facebook, Icon: FaFacebook, label: "Facebook" },
    { key: "twitter", url: social.twitter, Icon: FaTwitter, label: "Twitter" },
  ].filter((l) => l.url);

  return (
    <div className="max-w-4xl mx-auto px-6 py-24 md:px-12">
      <SEO pageKey="contact" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-8">
          {t("Get in Touch", "تواصل معنا")}
        </h1>
        <p className="text-lg text-muted-foreground mb-16 leading-relaxed max-w-xl mx-auto">
          {t(
            "We are currently accepting new projects. Reach out directly through any of the channels below to discuss your vision.",
            "نحن نقبل حالياً مشاريع جديدة. تواصل معنا مباشرة عبر أي من القنوات التالية لمناقشة رؤيتك."
          )}
        </p>

        <div className="flex flex-col items-center gap-10">
          {settings?.whatsappNumber && (
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 font-medium tracking-wide uppercase text-sm hover:bg-[#25D366]/90 transition-colors rounded-full"
            >
              <FaWhatsapp size={20} />
              {t("Chat on WhatsApp", "تواصل عبر واتساب")}
            </a>
          )}

          {settings?.contactEmail && (
            <a
              href={`mailto:${settings.contactEmail}`}
              className="flex items-center gap-3 text-lg hover:text-primary transition-colors font-serif"
            >
              <Mail size={20} />
              {settings.contactEmail}
            </a>
          )}

          {socialLinks.length > 0 && (
            <div className="flex items-center gap-8 pt-6 border-t border-border/50 w-full justify-center">
              {socialLinks.map(({ key, url, Icon, label }) => (
                <a
                  key={key}
                  href={url!}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="text-2xl text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon />
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
