"use client";

import Image from "next/image";
import Link from "next/link";
import ProductCard, { ProductCardData } from "@/components/ProductCard";
import HeroShowcase, { ShowcaseItem } from "@/components/HeroShowcase";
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
};

/** "Chargeur adaptable PC Dell 45W (19.5V - 2.31A)" -> "Dell 45W" */
function shortLabel(charger: ChargerCard) {
  const match = charger.name.match(/PC\s+([A-Za-z]+)/i);
  const brand = charger.brand || match?.[1] || charger.name;
  const power = /33W/.test(charger.name) ? "45W / 33W" : "45W";
  return `${brand} ${power}`;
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

  return (
    <div>
      {/* Banniere produits : les telephones arrivent en premier */}
      <section className="bg-paper pt-5 md:pt-7">
        <div className="container-page">
          <HeroShowcase items={showcase} />
        </div>
      </section>

      {/* Chargeurs PC : juste apres les telephones, surtout sur mobile */}
      {chargers.length > 0 && (
        <section className="bg-paper pt-8 md:pt-12">
          <div className="container-page">
            <div className="relative overflow-hidden rounded-3xl bg-navy-950 px-4 py-6 shadow-lg sm:px-6 md:px-8 md:py-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-accent/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-amber/10 blur-3xl"
              />

              <div className="relative mb-5 flex flex-wrap items-end justify-between gap-3 md:mb-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {isArabic ? "جديد · متوفر" : "Nouveau · En stock"}
                  </span>
                  <h2 className="mt-2 font-sora text-2xl font-extrabold text-white md:text-3xl">
                    {isArabic ? "شواحن الحاسوب" : "Chargeurs PC"}{" "}
                    <span className="text-accent">45W</span>
                  </h2>
                  <p className="mt-1 max-w-xl text-sm text-white/60">
                    {isArabic
                      ? "Dell، Lenovo، Acer، Asus — بسعر 37 د.ت فقط، مع الضمان."
                      : "Dell, Lenovo, Acer, Asus — à seulement "}
                    {!isArabic && <span className="font-bold text-white">37 DT</span>}
                    {!isArabic && ", garantis."}
                  </p>
                </div>
                <Link
                  href="/categories/informatique/informatique-accessoires-et-peripheriques"
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-accent hover:text-accent"
                >
                  {isArabic ? "عرض الكل ←" : "Tout voir →"}
                </Link>
              </div>

              <div className="relative grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {chargers.map((charger) => {
                  const image = charger.images?.[0] || "/images/placeholder-product.svg";
                  return (
                    <Link
                      key={charger.id}
                      href={`/produits/${charger.slug}`}
                      className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                    >
                      <div className="relative aspect-square overflow-hidden bg-white">
                        <Image
                          src={image}
                          alt={charger.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                        <span className="absolute left-2 top-2 rounded-full bg-navy-950/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                          {isArabic ? "جديد" : "Nouveau"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-bold text-navy-900">
                            {shortLabel(charger)}
                          </p>
                          <p className="truncate text-[11px] text-ink/45">
                            {isArabic ? "ضمان · توصيل 24-48 ساعة" : "Garantie · Livraison 24-48h"}
                          </p>
                        </div>
                        <span className="shrink-0 font-sora text-lg font-extrabold text-accent">
                          {formatPrice(charger.price).replace(".000", "")}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured / nouveautes */}
      {featured.length > 0 && (
        <section className="container-page py-10 md:py-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-sora text-2xl font-bold text-navy-900">
                {isArabic ? "جديدنا" : "Nouveautés"}
              </h2>
              <p className="mt-1 text-sm text-ink/50">
                {isArabic
                  ? "منتجات جديدة مختارة بعناية كل أسبوع."
                  : "De nouveaux produits sélectionnés chaque semaine."}
              </p>
            </div>
            <Link href="/produits" className="text-sm font-semibold text-accent hover:underline">
              {isArabic ? "عرض الكل ←" : "Tout voir →"}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Bandeau Promotions */}
      <section className="bg-navy-950 py-14">
        <div className="container-page flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-amber">Offres EliteTech</p>
            <h2 className="font-sora text-3xl font-extrabold text-white">
              Des prix qui font
              <br />
              <span className="text-accent">la différence.</span>
            </h2>
            <p className="mt-3 max-w-sm text-white/60">
              Smartphones, téléphones, audio et accessoires : le stock réel de la boutique
              EliteTech à Hammamet, livré partout en Tunisie.
            </p>
            <Link href="/produits" className="btn-primary mt-5 inline-flex">
              Voir tous les produits
            </Link>
          </div>
          <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full border-4 border-accent/30 bg-accent text-center text-white shadow-xl">
            <div>
              <p className="text-3xl font-extrabold">24-48h</p>
              <p className="text-xs">livraison</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau Reparation */}
      <section className="container-page py-14">
        <div className="grid grid-cols-1 gap-8 rounded-lg bg-navy-900 p-8 md:grid-cols-2 md:p-12">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-amber">Service réparation</p>
            <h2 className="font-sora text-2xl font-extrabold text-white sm:text-3xl">
              Votre smartphone mérite
              <br />
              <span className="text-accent">une seconde vie.</span>
            </h2>
            <p className="mt-3 max-w-md text-white/60">
              Demandez une estimation pour écran, batterie, connecteur, speaker, caméra ou diagnostic.
            </p>
            <Link href="/reparation" className="btn-primary mt-5 inline-flex">
              Demander un devis
            </Link>
          </div>
          <div className="flex items-center justify-center text-6xl">🔧📱</div>
        </div>
      </section>
    </div>
  );
}
