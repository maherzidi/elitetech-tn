"use client";

import Image from "next/image";
import Link from "next/link";
import ProductCard, { ProductCardData } from "@/components/ProductCard";
import HeroBanner, { ShowcaseItem } from "@/components/HeroBanner";
import TrustBar from "@/components/TrustBar";
import CategoryCircles from "@/components/CategoryCircles";
import { useLanguage } from "@/components/LanguageProvider";
import { formatPrice } from "@/lib/format";

export type ChargerCard = {
  id: string;
  name: string;
  nameAr: string | null;
  slug: string;
  sku: string;
  price: number;
  stock: number;
  images: string[];
  brand: string;
  wattage: "45W" | "33W";
};

function chargerBrand(charger: ChargerCard) {
  const match = charger.name.match(/PC\s+([A-Za-z]+)/i);
  return (charger.brand || match?.[1] || charger.name).trim();
}

/** "Chargeur adaptable PC Dell 45W (19.5V - 2.31A)" -> "Dell 45W" */
function shortLabel(charger: ChargerCard) {
  return `${chargerBrand(charger)} ${charger.wattage}`;
}

function LaptopIllustration() {
  return (
    <svg viewBox="0 0 220 150" className="w-full" aria-hidden="true">
      <defs>
        <linearGradient id="laptop-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2C6BFF" />
          <stop offset="55%" stopColor="#6FA8FF" />
          <stop offset="100%" stopColor="#FF8A2A" />
        </linearGradient>
      </defs>
      <rect x="42" y="10" width="136" height="92" rx="7" fill="#0C0C0D" />
      <rect x="49" y="17" width="122" height="78" rx="3" fill="url(#laptop-screen)" />
      <path d="M49 17h122v78H49z" fill="url(#laptop-screen)" opacity="0.85" />
      <path d="M68 62c14-20 30-26 44-14s27 8 40-12" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.5" />
      <path d="M18 104h184l-12 16H30Z" fill="#2A2A2E" />
      <path d="M92 104h36l-3 4H95Z" fill="#45454B" />
      <ellipse cx="110" cy="132" rx="72" ry="6" fill="#F5811F" opacity="0.25" />
    </svg>
  );
}

export default function HomeClient({
  featured,
  showcase,
  chargers,
}: {
  featured: ProductCardData[];
  showcase: ShowcaseItem[];
  chargers: ChargerCard[];
}) {
  const { locale } = useLanguage();
  const isArabic = locale === "ar";
  const chargerGroups = (["45W", "33W"] as const)
    .map((wattage) => ({
      wattage,
      items: chargers.filter((charger) => charger.wattage === wattage),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="bg-white">
      {/* Hero + cartes promo */}
      <section className="pt-4 md:pt-6">
        <div className="container-page grid gap-3 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-4">
          <HeroBanner items={showcase} />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
            <Link
              href="/categories/informatique/informatique-ordinateur-portable"
              className="group relative flex min-h-[168px] overflow-hidden rounded-2xl bg-[#151516] p-5 text-white transition hover:shadow-xl"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/25 blur-2xl"
              />
              <div className="relative z-10 flex max-w-[60%] flex-col items-start">
                <h3 className="font-sora text-lg font-extrabold leading-tight">
                  {isArabic ? (
                    <>
                      حواسيب
                      <br />
                      عالية الأداء
                    </>
                  ) : (
                    <>
                      Ordinateurs
                      <br />
                      Performants
                    </>
                  )}
                </h3>
                <p className="mt-1 text-[11px] text-white/60">
                  {isArabic ? "اعمل • ادرس • العب" : "Travaillez • Étudiez • Jouez"}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-accent px-3 py-1.5 text-[11px] font-bold text-accent transition group-hover:bg-accent group-hover:text-white">
                  {isArabic ? "اكتشف" : "Découvrir"}
                  <span aria-hidden="true">→</span>
                </span>
              </div>
              <div className="absolute -bottom-4 -right-6 w-[150px] rotate-[-4deg] transition-transform duration-300 group-hover:scale-[1.04] sm:w-[170px]">
                <LaptopIllustration />
              </div>
            </Link>

            <Link
              href="/categories/telephonie-tablette/telephonie-tablette-accessoires-telephones"
              className="group relative flex min-h-[168px] overflow-hidden rounded-2xl bg-[linear-gradient(120deg,#FFF3E4_0%,#FFE3C4_100%)] p-5 transition hover:shadow-xl"
            >
              <div className="relative z-10 flex max-w-[58%] flex-col items-start">
                <h3 className="font-sora text-lg font-extrabold leading-tight text-ink">
                  {isArabic ? (
                    <>
                      إكسسوارات
                      <br />
                      بجودة عالية
                    </>
                  ) : (
                    <>
                      Accessoires
                      <br />
                      de Qualité
                    </>
                  )}
                </h3>
                <p className="mt-1 text-[11px] text-ink/55">
                  {isArabic ? "كل ما يحتاجه هاتفك" : "Tout pour votre mobile"}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[11px] font-bold text-white transition group-hover:bg-accent-dark">
                  {isArabic ? "المزيد" : "Voir plus"}
                  <span aria-hidden="true">→</span>
                </span>
              </div>
              <div className="pointer-events-none absolute -bottom-3 -right-4 h-[150px] w-[150px]">
                <Image
                  src="/images/products/samsung-45w.png"
                  alt=""
                  fill
                  sizes="150px"
                  className="object-contain drop-shadow-[0_12px_18px_rgba(120,70,10,0.22)]"
                />
              </div>
              <div className="pointer-events-none absolute -bottom-6 right-16 h-[110px] w-[110px] rotate-[-12deg]">
                <Image
                  src="/images/products/cable-usb-c.png"
                  alt=""
                  fill
                  sizes="110px"
                  className="object-contain drop-shadow-[0_10px_14px_rgba(120,70,10,0.18)]"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Bandeau de confiance */}
      <section className="pt-4 md:pt-5">
        <div className="container-page">
          <TrustBar />
        </div>
      </section>

      {/* Chargeurs PC : juste apres les telephones, surtout sur mobile.
          Groupes separes 45W et 33W, chacun dans son propre bloc. */}
      {chargerGroups.length > 0 && (
        <section className="pt-8 md:pt-10">
          <div className="container-page space-y-4">
            {chargerGroups.map((group) => {
              const brandsList = Array.from(new Set(group.items.map(chargerBrand)));
              const prices = group.items.map((charger) => charger.price);
              const minPrice = Math.min(...prices);
              const allSamePrice = prices.every((price) => price === prices[0]);
              const minPriceLabel = formatPrice(minPrice)
                .replace(".000", "")
                .replace("DT", isArabic ? "د.ت" : "DT");
              return (
                <div
                  key={group.wattage}
                  className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm sm:p-5"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                          <rect x="6" y="7" width="12" height="13" rx="2.5" />
                          <path d="M9.5 7V3.5M14.5 7V3.5M12 12v3M10.5 20v1.5M13.5 20v1.5" strokeLinecap="round" />
                        </svg>
                      </span>
                      <div>
                        <h2 className="font-sora text-lg font-extrabold text-ink sm:text-xl">
                          {isArabic ? "شواحن الحاسوب" : "Chargeurs PC"}{" "}
                          <span className="text-accent">{group.wattage}</span>
                        </h2>
                        <p className="text-[11.5px] text-ink/50">
                          {isArabic
                            ? `${brandsList.join("، ")} — ${
                                allSamePrice ? `بسعر ${minPriceLabel} فقط` : `ابتداءً من ${minPriceLabel}`
                              }.`
                            : `${brandsList.join(", ")} — ${
                                allSamePrice ? `à seulement ${minPriceLabel}, garantis` : `à partir de ${minPriceLabel}`
                              }.`}
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/categories/informatique/informatique-accessoires-et-peripheriques"
                      className="rounded-full border border-black/10 px-4 py-2 text-[11.5px] font-bold text-ink transition hover:border-accent hover:text-accent"
                    >
                      {isArabic ? "عرض الكل ←" : "Tout voir →"}
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                    {group.items.map((charger) => {
                      const image = charger.images?.[0] || "/images/placeholder-product.svg";
                      return (
                        <Link
                          key={charger.id}
                          href={`/produits/${charger.slug}`}
                          className="group flex flex-col items-center gap-2 overflow-hidden rounded-xl border border-black/5 bg-[#FAFAFA] p-3 text-center transition hover:border-accent/30 hover:bg-white hover:shadow-md sm:flex-row sm:items-center sm:gap-3 sm:p-2.5 sm:text-left"
                        >
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-white sm:h-[68px] sm:w-[68px]">
                            <Image
                              src={image}
                              alt={charger.name}
                              fill
                              sizes="80px"
                              className="object-contain p-1 transition-transform duration-300 group-hover:scale-[1.05]"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[12.5px] font-bold text-ink">
                              {shortLabel(charger)}
                            </p>
                            <p className="hidden truncate text-[10.5px] text-ink/45 sm:block">
                              {isArabic ? "ضمان · توصيل 24-48 ساعة" : "Garantie · Livraison 24-48h"}
                            </p>
                            <p className="mt-0.5 font-sora text-base font-extrabold text-accent sm:mt-1">
                              {formatPrice(charger.price).replace(".000", "")}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Cercles de categories */}
      <section className="pt-8 md:pt-10">
        <div className="container-page">
          <div className="flex items-center justify-between gap-4 pb-2">
            <h2 className="font-sora text-base font-extrabold text-ink sm:text-xl">
              {isArabic ? "تسوق حسب الفئة" : "Explorer les catégories"}
            </h2>
            <Link href="/produits" className="hidden whitespace-nowrap text-[12px] font-bold text-accent hover:underline sm:inline">
              {isArabic ? "كل المنتجات" : "Tous les produits"} →
            </Link>
          </div>
          <CategoryCircles />
        </div>
      </section>

      {/* Produits populaires */}
      {featured.length > 0 && (
        <section className="container-page pt-8 md:pt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-sora text-[26px] font-extrabold tracking-tight text-ink sm:text-3xl">
              {isArabic ? (
                <>
                  منتجات <span className="text-accent">مميزة</span>
                </>
              ) : (
                <>
                  Produits{" "}
                  <span className="relative inline-block text-accent">
                    Populaires
                    <span aria-hidden="true" className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-accent" />
                  </span>
                </>
              )}
            </h2>
            <Link
              href="/produits"
              className="inline-flex items-center gap-2 rounded-full bg-[#111] px-5 py-2.5 text-[12px] font-bold text-white transition hover:bg-accent"
            >
              {isArabic ? "كل المنتجات" : "Voir tous les produits"}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Bandeau Promotions */}
      <section className="pt-10 md:pt-14">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-2xl bg-[#111] px-6 py-10 md:px-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-accent/25 blur-3xl"
            />
            <div className="relative flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
              <div className="text-center sm:text-left">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                  {isArabic ? "عروض EliteTech" : "Offres EliteTech"}
                </p>
                <h2 className="font-sora text-3xl font-extrabold leading-tight text-white">
                  {isArabic ? "أسعار" : "Des prix qui font"}
                  <br />
                  <span className="text-accent">{isArabic ? "تصنع الفرق." : "la différence."}</span>
                </h2>
                <p className="mt-3 max-w-sm text-sm text-white/60">
                  {isArabic
                    ? "هواتف، صوت وإكسسوارات: مخزون حقيقي في متجر EliteTech بحمامات، توصيل لكل تونس."
                    : "Smartphones, téléphones, audio et accessoires : le stock réel de la boutique EliteTech à Hammamet, livré partout en Tunisie."}
                </p>
                <Link href="/produits" className="btn-primary mt-5 inline-flex rounded-full">
                  {isArabic ? "كل المنتجات" : "Voir tous les produits"}
                </Link>
              </div>
              <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full border-4 border-accent/30 bg-accent text-center text-white shadow-xl">
                <div>
                  <p className="text-3xl font-extrabold">24-48h</p>
                  <p className="text-xs">{isArabic ? "توصيل" : "livraison"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau Reparation */}
      <section className="container-page pt-10 pb-12 md:pt-12">
        <div className="grid grid-cols-1 gap-8 rounded-2xl bg-[#F6F6F7] p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              {isArabic ? "خدمة الإصلاح" : "Service réparation"}
            </p>
            <h2 className="font-sora text-2xl font-extrabold text-ink sm:text-3xl">
              {isArabic ? "هاتفك يستحق" : "Votre smartphone mérite"}
              <br />
              <span className="text-accent">{isArabic ? "حياة ثانية." : "une seconde vie."}</span>
            </h2>
            <p className="mt-3 max-w-md text-sm text-ink/60">
              {isArabic
                ? "اطلب تقديرًا للشاشة، البطارية، الموصل، السماعة، الكاميرا أو التشخيص."
                : "Demandez une estimation pour écran, batterie, connecteur, speaker, caméra ou diagnostic."}
            </p>
            <Link href="/reparation" className="btn-primary mt-5 inline-flex rounded-full">
              {isArabic ? "اطلب عرض سعر" : "Demander un devis"}
            </Link>
          </div>
          <div className="flex items-center justify-center text-6xl">🔧📱</div>
        </div>
      </section>
    </div>
  );
}
