"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { useLanguage } from "./LanguageProvider";
import { formatPrice, formatPriceOrAsk } from "@/lib/format";
import { productStatus, statusLabel } from "@/lib/product-status";

export type ProductCardData = {
  id: string;
  name: string;
  nameAr?: string | null;
  slug: string;
  sku: string;
  price: number;
  comparePrice?: number | null;
  stock: number;
  images: string[];
  colors?: string[];
  specs?: Record<string, unknown> | null;
  isNew?: boolean;
};

export default function ProductCard({ product }: { product: ProductCardData }) {
  const { addItem } = useCart();
  const { t, locale } = useLanguage();
  const image = product.images?.[0] || "/images/placeholder-product.svg";
  const displayName = locale === "ar" && product.nameAr ? product.nameAr : product.name;
  const status = productStatus(product.stock, product.specs);
  const inStock = status === "in_stock";
  const colors = product.colors ?? [];
  // Avec plusieurs coloris, on laisse choisir directement depuis la carte :
  // plus besoin d'ouvrir la fiche pour un simple ajout au panier.
  const [color, setColor] = useState<string | null>(colors[0] ?? null);

  useEffect(() => {
    setColor((current) => {
      if (current && colors.includes(current)) return current;
      return colors[0] ?? null;
    });
  }, [colors.join("|")]);

  const discount =
    product.comparePrice && product.comparePrice > product.price
      ? Math.round((1 - product.price / product.comparePrice) * 100)
      : 0;

  const statusClass =
    status === "in_stock"
      ? "text-green-600"
      : status === "arriving"
        ? "text-amber-dark"
        : "text-red-500";

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-black/5 bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
      <Link
        href={`/produits/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#ffffff,#f4f4f5)]"
      >
        <Image
          src={image}
          alt={displayName}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-contain p-4 drop-shadow-[0_12px_18px_rgba(15,23,42,0.10)] transition-transform duration-300 group-hover:scale-[1.04]"
        />
        {discount > 0 ? (
          <span className="absolute right-2 top-2 rounded-full bg-accent px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm">
            -{discount} %
          </span>
        ) : product.isNew ? (
          <span className="absolute right-2 top-2 rounded-full bg-[#F5A623] px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wide text-white shadow-sm">
            {locale === "ar" ? "جديد" : "Nouveau"}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <Link
          href={`/produits/${product.slug}`}
          className="line-clamp-2 min-h-[2.5rem] text-[13px] font-semibold leading-snug text-ink transition hover:text-accent"
        >
          {displayName}
        </Link>

        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-sora text-[17px] font-extrabold tracking-tight text-accent">
            {formatPriceOrAsk(product.price, locale).replace(".000", "")}
          </span>
          {discount > 0 && (
            <span className="text-[11px] font-medium text-ink/35 line-through">
              {formatPrice(product.comparePrice!).replace(".000", "")}
            </span>
          )}
        </div>

        <span className={`text-[11px] font-medium ${statusClass}`}>
          {statusLabel(status, locale)}
        </span>

        {colors.length > 1 && (
          <label className="mt-1 block">
            <span className="sr-only">{locale === "ar" ? "اللون" : "Couleur"}</span>
            <select
              value={color ?? ""}
              onChange={(e) => setColor(e.target.value)}
              className="w-full rounded-lg border border-black/10 bg-white px-2 py-1.5 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {colors.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        )}

        {!inStock ? (
          <Link
            href={`/produits/${product.slug}`}
            className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-bold text-ink transition hover:border-accent hover:text-accent"
          >
            {t("view_product")}
          </Link>
        ) : (
          <button
            onClick={() =>
              addItem({
                productId: product.id,
                name: product.name,
                slug: product.slug,
                sku: product.sku,
                price: product.price,
                image,
                stock: product.stock,
                color: colors.length > 0 ? color : null,
              })
            }
            className="mt-auto inline-flex w-full items-center justify-center gap-1 whitespace-nowrap rounded-full bg-accent px-2.5 py-2 text-[11px] font-bold text-white transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50 sm:gap-1.5 sm:px-4 sm:text-xs"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 4h2l2.4 11h11l2-8H6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.3" fill="currentColor" stroke="none" />
              <circle cx="18" cy="20" r="1.3" fill="currentColor" stroke="none" />
            </svg>
            {t("add_to_cart")}
          </button>
        )}
      </div>
    </div>
  );
}
