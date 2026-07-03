import { useLanguage } from "@/hooks/use-language";
import { useGetSettings } from "@workspace/api-client-react";
import { FaInstagram, FaLinkedin, FaBehance, FaFacebook, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";

export function Footer() {
  const { t, lang } = useLanguage();
  const { data: settings } = useGetSettings();
  const social = (settings?.socialLinks || {}) as Record<string, string | null | undefined>;
  const whatsapp = settings?.whatsappNumber?.replace(/[^\d+]/g, "");

  const links = [
    { key: "instagram", url: social.instagram, Icon: FaInstagram, label: "Instagram" },
    { key: "linkedin", url: social.linkedin, Icon: FaLinkedin, label: "LinkedIn" },
    { key: "behance", url: social.behance, Icon: FaBehance, label: "Behance" },
    { key: "facebook", url: social.facebook, Icon: FaFacebook, label: "Facebook" },
    { key: "twitter", url: social.twitter, Icon: FaTwitter, label: "Twitter" },
  ].filter((l) => l.url);

  const brandName = settings ? (lang === "en" ? settings.nameEn : settings.nameAr) : "ArchHive";

  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-start">
          <span className="font-serif text-xl font-bold tracking-tight">{brandName}</span>
          <span className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ArchHive. {t("All rights reserved.", "جميع الحقوق محفوظة.")}
          </span>
        </div>

        <div className="flex items-center gap-5">
          {links.map(({ key, url, Icon, label }) => (
            <a
              key={key}
              href={url!}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="text-muted-foreground hover:text-foreground transition-colors text-xl"
            >
              <Icon />
            </a>
          ))}
          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp.replace(/^\+/, "")}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="text-muted-foreground hover:text-[#25D366] transition-colors text-xl"
            >
              <FaWhatsapp />
            </a>
          )}
          {settings?.contactEmail && (
            <a
              href={`mailto:${settings.contactEmail}`}
              aria-label="Email"
              title={settings.contactEmail}
              className="text-muted-foreground hover:text-foreground transition-colors text-xl"
            >
              <Mail size={20} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
