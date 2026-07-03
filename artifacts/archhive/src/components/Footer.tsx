import { useLanguage } from "@/hooks/use-language";
import { useGetSettings } from "@workspace/api-client-react";
import { FaInstagram, FaLinkedin, FaBehance, FaFacebook, FaTwitter, FaWhatsapp } from "react-icons/fa";

export function Footer() {
  const { t } = useLanguage();
  const { data: settings } = useGetSettings();
  const social = (settings?.socialLinks || {}) as Record<string, string | null | undefined>;

  const links = [
    { key: "instagram", url: social.instagram, Icon: FaInstagram, label: "Instagram" },
    { key: "linkedin", url: social.linkedin, Icon: FaLinkedin, label: "LinkedIn" },
    { key: "behance", url: social.behance, Icon: FaBehance, label: "Behance" },
    { key: "facebook", url: social.facebook, Icon: FaFacebook, label: "Facebook" },
    { key: "twitter", url: social.twitter, Icon: FaTwitter, label: "Twitter" },
  ].filter((l) => l.url);

  return (
    <footer className="p-12 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
      <div>&copy; {new Date().getFullYear()} ArchHive. {t("All rights reserved.", "جميع الحقوق محفوظة.")}</div>
      <div className="flex items-center gap-5">
        {links.map(({ key, url, Icon, label }) => (
          <a
            key={key}
            href={url!}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="hover:text-foreground transition-colors text-lg"
          >
            <Icon />
          </a>
        ))}
        {settings?.whatsappNumber && (
          <a
            href={`https://wa.me/${settings.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="hover:text-foreground transition-colors text-lg"
          >
            <FaWhatsapp />
          </a>
        )}
      </div>
    </footer>
  );
}
