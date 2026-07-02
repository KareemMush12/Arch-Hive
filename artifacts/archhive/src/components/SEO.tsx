import { Helmet } from "react-helmet-async";
import { useListSeoMeta, useGetSettings } from "@workspace/api-client-react";
import { useLanguage } from "@/hooks/use-language";
import { useEffect } from "react";
import { useTrackPageview } from "@workspace/api-client-react";

interface SEOProps {
  pageKey: string;
  projectSlug?: string;
}

export function SEO({ pageKey, projectSlug }: SEOProps) {
  const { lang } = useLanguage();
  const { data: settings } = useGetSettings();
  const { data: seoList } = useListSeoMeta();
  const trackPageview = useTrackPageview();

  const seo = seoList?.find((s) => s.page === pageKey);
  const siteName = settings ? (lang === "en" ? settings.nameEn : settings.nameAr) : "ArchHive";
  const title = seo ? (lang === "en" ? seo.titleEn : seo.titleAr) : siteName;
  const description = seo ? (lang === "en" ? seo.descriptionEn : seo.descriptionAr) : "";

  useEffect(() => {
    trackPageview.mutate({ 
      data: { 
        page: pageKey, 
        projectSlug: projectSlug 
      } 
    });
  }, [pageKey, projectSlug]);

  return (
    <Helmet>
      <title>{`${title} | ${siteName}`}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {settings?.logoUrl && <meta property="og:image" content={`/api/storage${settings.logoUrl}`} />}
      <meta property="og:type" content="website" />
    </Helmet>
  );
}
