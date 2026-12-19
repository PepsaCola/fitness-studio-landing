import { useLocale, useTranslations } from "next-intl";
import { gallery } from "@/data/media";
import { localize } from "@/lib/localize";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";

export function Gallery() {
  const t = useTranslations("Gallery");
  const locale = useLocale();

  return (
    <section
      aria-labelledby="gallery-title"
      className="bg-ink px-4 pt-5 pb-3 lg:px-[1.5625%] lg:pt-[calc(0.01575*var(--sf))] lg:pb-[calc(0.00691*var(--sf))]"
    >
      <h2 id="gallery-title" className="sr-only">
        {t("title")}
      </h2>
      <ul className="mx-auto grid max-w-[1920px] grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
        {gallery.map((item, index) => (
          <Reveal as="li" key={item.id} delay={index * 60}>
            <div className="relative aspect-square overflow-hidden rounded-[4px]">
              <Media
                image={item.image}
                alt={item.image ? localize(item.image.alt, locale) : ""}
                tone={item.tone}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
