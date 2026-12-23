import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import FadeUp from "./FadeUp";

export default function Categories() {
  const t = useTranslations("Categories");

  return (
    <section id="categories" className="border-t border-border py-24 md:py-32 px-6 md:px-10">
      <div className="mx-auto max-w-7xl">

        <FadeUp className="mb-14">
          <p className="text-[11px] uppercase tracking-[0.3em] text-cherry mb-3 font-medium">{t("eyebrow")}</p>
          <h2 className="font-brand text-4xl md:text-5xl text-ink">{t("heading")}</h2>
        </FadeUp>

        <FadeUp>
          <Link
            href="/customize"
            className="group grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto bg-choco text-white transition-colors hover:bg-ink"
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden">
              <Image
                src="/photos/cat-suit.jpg"
                alt={t("suit.photoAlt")}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition: "center 15%" }}
              />
            </div>
            <div className="flex flex-col justify-center px-8 py-10 md:px-12">
              <p className="text-[10px] uppercase tracking-[0.3em] mb-2 text-white/60">{t("suit.sub")}</p>
              <h3 className="font-brand text-3xl md:text-4xl mb-4 text-white">{t("suit.label")}</h3>
              <p className="text-sm leading-relaxed mb-8 font-light text-white/70">{t("suit.description")}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium text-white">{t("suit.price")}</span>
                <span className="text-[12px] tracking-wide underline underline-offset-4 text-white/80">{t("configureCta")}</span>
              </div>
            </div>
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
