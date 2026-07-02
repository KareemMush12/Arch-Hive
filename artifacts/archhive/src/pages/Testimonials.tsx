import { useLanguage } from "@/hooks/use-language";
import { useListTestimonials } from "@workspace/api-client-react";
import { SEO } from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

export default function Testimonials() {
  const { t, lang } = useLanguage();
  const { data: testimonials, isLoading } = useListTestimonials();

  return (
    <div className="max-w-6xl mx-auto px-6 py-24 md:px-12">
      <SEO pageKey="testimonials" />
      <h1 className="text-4xl font-serif font-bold tracking-tight mb-12 text-center">
        {t("Client Testimonials", "آراء العملاء")}
      </h1>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 bg-muted animate-pulse rounded-sm"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials?.map((testimonial) => (
            <Card key={testimonial.id} className="bg-card border-none shadow-sm">
              <CardContent className="p-8 flex flex-col gap-6">
                <div className="flex gap-1 text-yellow-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < testimonial.rating ? "currentColor" : "none"}
                      className={i < testimonial.rating ? "text-yellow-500" : "text-muted-foreground"}
                    />
                  ))}
                </div>
                <p className="text-lg italic leading-relaxed text-muted-foreground">
                  "{lang === "en" ? testimonial.textEn : testimonial.textAr}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <Avatar>
                    {testimonial.avatarUrl && <AvatarImage src={`/api/storage${testimonial.avatarUrl}`} />}
                    <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
