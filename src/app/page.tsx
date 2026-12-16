import { prisma } from "@/lib/prisma";
import HomeClient from "./HomeClient";
import { productColors } from "@/lib/product-variants";

export const revalidate = 60;

// Produits mis en avant dans le diaporama du hero.
// L'ordre de ce tableau est l'ordre d'affichage.
const SHOWCASE: { sku: string; label: string; image: string }[] = [
  { sku: "20000010", label: "HONOR X5c Plus 4/128", image: "/images/products/honor-x5c-plus-2026.png" },
  { sku: "C-1793261256793", label: "HONOR X6C 6/256", image: "/images/products/honor-x6c.webp" },
  { sku: "20000011", label: "Redmi 15C 6/128", image: "/images/products/redmi-15c.webp" },
  { sku: "20000012", label: "Redmi A7 Pro 4/128", image: "/images/products/redmi-a7-pro.webp" },
  { sku: "20000013", label: "Infinix Smart 20 4/128", image: "/images/products/infinix-smart-20.webp" },
  { sku: "20000014", label: "OPPO A6c 4/128", image: "/images/products/oppo-a6c.webp" },
];

// Visuels officiels recadrÃ©s (le render HONOR X5c Plus "eveille" remplace
// l'ancienne photo ou le telephone etait pose, ecran eteint).
const SHOWCASE_IMAGE_OVERRIDES: Record<string, string> = {
  "20000010": "/images/products/honor-x5c-plus-2026.png",
};

// Chargeurs PC mis en avant juste apres les telephones (surtout sur mobile),
// separes en deux groupes : 45W et 33W. L'ordre est l'ordre d'affichage.
const CHARGER_SKUS = [
  "PC-DELL-45W",
  "PC-LENOVO-45W",
  "PC-ACER-45W",
  "PC-HP-45W",
  "PC-ASUS-45W-33W",
];

export default async function HomePage() {
  const [featured, showcaseProducts, chargerProducts] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true, price: { gt: 0 }, sku: { notIn: CHARGER_SKUS } },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
      take: 10,
    }),
    prisma.product.findMany({
      where: { isActive: true, sku: { in: SHOWCASE.map((item) => item.sku) } },
      include: { brand: true },
    }),
    prisma.product.findMany({
      where: { isActive: true, stock: { gt: 0 }, sku: { in: CHARGER_SKUS } },
      include: { brand: true },
    }),
  ]);

  const serializedFeatured = featured.map((p) => ({
    id: p.id,
    name: p.name,
    nameAr: p.nameAr,
    slug: p.slug,
    sku: p.sku,
    price: Number(p.price),
    comparePrice: p.comparePrice ? Number(p.comparePrice) : null,
    stock: p.stock,
    images: p.images,
    colors: productColors(p.specs),
    specs: p.specs as Record<string, unknown> | null,
    isNew: Date.now() - new Date(p.createdAt).getTime() < 30 * 24 * 60 * 60 * 1000,
  }));

  const bySku = new Map(showcaseProducts.map((p) => [p.sku, p]));
  const showcase = SHOWCASE.flatMap(({ sku, label, image }) => {
    const product = bySku.get(sku);
    if (!product || product.stock <= 0) return [];
    return [
      {
        id: product.id,
        sku: product.sku,
        name: label,
        brand: product.brand?.name || "",
        price: Number(product.price),
        image: SHOWCASE_IMAGE_OVERRIDES[sku] || product.images[0] || image,
        slug: product.slug,
        stock: product.stock,
      },
    ];
  });

  const chargerBySku = new Map(chargerProducts.map((p) => [p.sku, p]));
  const chargers = CHARGER_SKUS.flatMap((sku) => {
    const product = chargerBySku.get(sku);
    if (!product) return [];
    return [
      {
        id: product.id,
        name: product.name,
        nameAr: product.nameAr,
        slug: product.slug,
        sku: product.sku,
        price: Number(product.price),
        stock: product.stock,
        images: product.images,
        brand: product.brand?.name || "",
        wattage: /33W/.test(product.name) ? ("33W" as const) : ("45W" as const),
      },
    ];
  });

  return <HomeClient featured={serializedFeatured} showcase={showcase} chargers={chargers} />;
}
