"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { formatPrice } from "@/lib/format";

export type ShowcaseItem = {
  id: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  image: string | null;
  slug: string;
  stock: number;
};

export default function HeroBanner({ items }: { items: ShowcaseItem[] }) {
  const { locale } = useLanguage();
  const isArabic = locale === "ar";
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (step: number) => {
      if (items.length < 2) return;
      setDirection(step > 0 ? "next" : "prev");
      setIndex((current) => (current + step + items.length) % items.length);
    },
    [items.length]
  );

  useEffect(() => {
    if (paused || items.length < 2) return;
    const timer = window.setInterval(() => {
      setDirection("next");
      setIndex((current) => (current + 1) % items.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  if (!items.length) return null;

  const item = items[index];

  return (
    <div
      className="group relative min-w-0 overflow-hidden rounded-2xl border border-black/5 bg-[linear-gradient(115deg,#F4F4F5_0%,#FFFFFF_48%,#FFF0E1_100%)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(event) => {
        touchX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const delta = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
        if (Math.abs(delta) > 40) go(delta > 0 ? -1 : 1);
        touchX.current = null;
      }}
    >
      {/* Formes decoratives */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-1/2 overflow-hidden">
        <span className="absolute -right-24 top-6 h-72 w-72 rounded-full bg-accent/10 blur-2xl" />
        <span className="absolute right-8 top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-b from-accent/20 via-accent/5 to-transparent" />
      </div>

      <div className="relative grid min-h-[400px] grid-cols-1 md:min-h-[370px] md:grid-cols-[1.08fr_1fr]">
        <div className="order-2 flex min-w-0 flex-col justify-center gap-4 px-6 pb-8 pt-2 md:order-1 md:px-10 md:py-9 lg:px-12">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-accent">
              {item.brand || "EliteTech"}
            </span>
            <span className="text-[11px] font-medium text-ink/35">
              {index + 1} / {items.length}
            </span>
          </div>

          <h1 className="font-sora text-[34px] font-extrabold leading-[1.02] tracking-tight text-ink sm:text-[42px] lg:text-[52px]">
            {isArabic ? (
              <>
                هواتف ذكية
                <br />
                <span className="italic text-accent">بأفضل الأسعار !</span>
              </>
            ) : (
              <>
                Smartphones
                <br />
                <span className="italic text-accent">à petits prix !</span>
              </>
            )}
          </h1>

          <p className="max-w-sm text-[13.5px] leading-relaxed text-ink/65 sm:text-sm">
            {isArabic
              ? "أداء وأناقة وابتكار بأفضل سعر."
              : "Performance, style et innovation au meilleur prix."}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href={`/produits/${item.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[13px] font-bold text-white shadow-md shadow-accent/25 transition hover:bg-accent-dark"
            >
              {isArabic ? "اشترِ الآن" : "Acheter maintenant"}
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <div className="leading-tight">
              <p className="font-sora text-2xl font-extrabold tracking-tight text-ink">
                {formatPrice(item.price).replace(".000", "")}
              </p>
              <p className="max-w-[190px] truncate text-[11px] font-medium text-ink/50">{item.name}</p>
            </div>
          </div>
        </div>

        <Link
          href={`/produits/${item.slug}`}
          className="relative order-1 flex w-full min-w-0 items-center justify-center px-6 pt-6 md:order-2 md:px-4 md:py-6"
          aria-label={item.name}
        >
          {item.image ? (
            <img
              key={item.id}
              src={item.image}
              alt={item.name}
              loading="eager"
              fetchPriority="high"
              className={`hero-slide-${
                direction === "next" ? "next" : "prev"
              } max-h-[210px] w-auto max-w-full object-contain drop-shadow-[0_28px_30px_rgba(20,20,22,0.18)] sm:max-h-[250px] md:max-h-[320px]`}
            />
          ) : (
            <span className="text-7xl">📱</span>
          )}
        </Link>
      </div>

      {items.length > 1 && (
        <div className="relative z-10 flex items-center gap-2 px-6 pb-5 md:absolute md:bottom-5 md:left-10 md:px-0 lg:left-12">
          {items.map((it, i) => (
            <button
              key={it.id}
              type="button"
              onClick={() => {
                setDirection(i > index ? "next" : "prev");
                setIndex(i);
              }}
              aria-label={`Afficher ${it.name}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-accent" : "w-2 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      )}

      {items.length > 1 && (
        <div className="absolute bottom-4 right-4 z-10 flex gap-1.5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Produit précédent"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-white/90 text-ink shadow-sm backdrop-blur transition hover:bg-accent hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="m14.5 5-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Produit suivant"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-white/90 text-ink shadow-sm backdrop-blur transition hover:bg-accent hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="m9.5 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
