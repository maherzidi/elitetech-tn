/* Ajoute les 4 chargeurs PC dans la base de l'application de caisse
 * "Elitetech Gestion" installee sur ce PC.
 *
 * - l'application doit etre fermee avant de lancer ce script ;
 * - une sauvegarde de la base est creee ;
 * - les photos sont copiees dans le dossier photos de la caisse ;
 * - les identifiants sont numeriques (compatibles avec l'interface).
 *
 * Usage : node scripts/add-chargers-to-caisse.mjs
 */
import fs from "node:fs";
import path from "node:path";

const CAISSE_DIR = "C:\\Users\\Elite Tech\\Documents\\Elitetech";
const DB_PATH = path.join(CAISSE_DIR, "base-de-donnees", "elitetech.json");
const PHOTOS_DIR = path.join(CAISSE_DIR, "photos");

const SKUS = ["PC-DELL-45W", "PC-LENOVO-45W", "PC-ACER-45W", "PC-ASUS-45W-33W"];
const BRANDS = {
  "PC-DELL-45W": "Dell",
  "PC-LENOVO-45W": "Lenovo",
  "PC-ACER-45W": "Acer",
  "PC-ASUS-45W-33W": "Asus",
};

for (const line of fs.readFileSync(path.join(process.cwd(), ".env.local"), "utf8").split(/\r?\n/)) {
  const match = line.match(/^([A-Za-z0-9_]+)=(.*)$/);
  if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^"|"$/g, "");
}

const { PrismaClient } = await import("@prisma/client");
const prisma = new PrismaClient();
const siteProducts = await prisma.product.findMany({
  where: { sku: { in: SKUS } },
  select: { sku: true, name: true, description: true, price: true, purchasePrice: true, stock: true, images: true },
});
await prisma.$disconnect();

const bySku = new Map(siteProducts.map((p) => [p.sku, p]));

const db = JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
db.settings = db.settings || {};
db.settings.cats = db.settings.cats || {};
const infSubs = db.settings.cats["Informatique"] || [];
const sub = infSubs.find((value) => /accessoires/i.test(value)) || infSubs[0] || "";
if (!sub) db.settings.cats["Informatique"] = [sub];

const backup = path.join(
  CAISSE_DIR,
  "base-de-donnees",
  `elitetech.avant-chargeurs-${new Date().toISOString().replace(/[:.]/g, "-")}.json`,
);
fs.copyFileSync(DB_PATH, backup);
console.log("Sauvegarde :", backup);

const baseId = Date.now();
const stamp = Date.now();
let index = 0;

for (const sku of SKUS) {
  const site = bySku.get(sku);
  if (!site) {
    console.log("Produit site introuvable :", sku);
    continue;
  }

  const existing = db.products.find((p) => p.code === sku);
  const id = existing ? existing.id : baseId + index;
  index += 1;

  const entry = {
    id,
    code: sku,
    name: site.name,
    cat: "Informatique",
    brand: BRANDS[sku],
    sup: "",
    qty: site.stock,
    min: 0,
    buy: Number(site.purchasePrice),
    price: Number(site.price),
    sub,
    track: false,
    desc: site.description || "",
    photo: stamp + index,
  };

  if (existing) {
    Object.assign(existing, entry);
    console.log("Mis a jour :", site.name, "| id", id);
  } else {
    db.products.push(entry);
    console.log("Ajoute :", site.name, "| id", id);
  }

  const image = site.images?.[0];
  if (image) {
    try {
      const res = await fetch(image);
      if (res.ok) {
        const buffer = Buffer.from(await res.arrayBuffer());
        fs.mkdirSync(PHOTOS_DIR, { recursive: true });
        fs.writeFileSync(path.join(PHOTOS_DIR, `${id}.jpg`), buffer);
        console.log("   photo :", `${id}.jpg`, buffer.length, "octets");
      }
    } catch (error) {
      console.log("   photo impossible :", error.message);
    }
  }
}

const tmp = DB_PATH + ".tmp";
fs.writeFileSync(tmp, JSON.stringify(db), "utf8");
fs.renameSync(tmp, DB_PATH);
console.log("Base caisse mise a jour :", db.products.length, "produits.");
