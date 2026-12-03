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

  const statusClass =
    status === "in_stock"
      ? "text-green-600"
      : status === "arriving"
        ? "text-amber-dark"
        : "text-red-500";

  return (
    <div className="card group flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      <Link href={`/produits/${product.slug}`} className="relative block aspect-square bg-[radial-gradient(circle_at_50%_40%,#ffffff,#f5f6f8)]">
        <Image src={image} alt={displayName} fill className="object-contain p-4 drop-shadow-[0_10px_16px_rgba(15,23,42,0.12)] transition-transform group-hover:scale-105" />
        {product.comparePrice && product.comparePrice > product.price && (
          <span className="absolute left-2 top-2 rounded bg-amber px-2 py-0.5 text-xs font-bold text-navy-950">
            PROMO
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <Link href={`/produits/${product.slug}`} className="line-clamp-2 min-h-[2.5rem] text-sm font-medium text-ink hover:text-accent">
          {displayName}
        </Link>
        <div className="flex items-baseline gap-2">
          <span className="text-base font-extrabold text-accent">
            {formatPriceOrAsk(product.price, locale)}
          </span>
          {product.comparePrice && product.comparePrice > product.price && (
            <span className="text-xs text-ink/40 line-through">{formatPrice(product.comparePrice)}</span>
          )}
        </div>
        <span className={`text-xs font-medium ${statusClass}`}>
          {statusLabel(status, locale)}
        </span>
        {colors.length > 1 && (
          <label className="mt-1 block">
            <span className="sr-only">{locale === "ar" ? "اللون" : "Couleur"}</span>
            <select
              value={color ?? ""}
              onChange={(e) => setColor(e.target.value)}
              className="w-full rounded-md border border-black/10 bg-white px-2 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent"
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
          <Link href={`/produits/${product.slug}`} className="btn-dark mt-1 w-full">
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
            className="btn-dark mt-1 w-full disabled:bg-ink/20"
          >
            {t("add_to_cart")}
          </button>
        )}
      </div>
    </div>
  );
}
