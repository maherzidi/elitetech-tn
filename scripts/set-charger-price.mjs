import fs from "node:fs";
import path from "node:path";

for (const line of fs.readFileSync(path.join(process.cwd(), ".env.local"), "utf8").split(/\r?\n/)) {
  const match = line.match(/^([A-Za-z0-9_]+)=(.*)$/);
  if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^"|"$/g, "");
}

const SKUS = ["PC-DELL-45W", "PC-LENOVO-45W", "PC-ACER-45W", "PC-ASUS-45W-33W"];

const { PrismaClient } = await import("@prisma/client");
const prisma = new PrismaClient();

const result = await prisma.product.updateMany({
  where: { sku: { in: SKUS } },
  data: { price: 37, isFeatured: true, isActive: true },
});

const products = await prisma.product.findMany({
  where: { sku: { in: SKUS } },
  select: { name: true, sku: true, price: true, stock: true, isFeatured: true, slug: true },
  orderBy: { name: "asc" },
});

console.log(`Mis à jour : ${result.count} produit(s)`);
for (const p of products) {
  console.log(`${p.sku} | ${Number(p.price)} DT | stock ${p.stock} | featured ${p.isFeatured} | /produits/${p.slug}`);
}

await prisma.$disconnect();
