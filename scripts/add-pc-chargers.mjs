/* Ajoute (ou met à jour) les 4 chargeurs PC Dell / Lenovo / Acer / Asus.
 *
 * - envoie chaque visuel sur le stockage Blob via l'API admin ;
 * - crée la fiche produit avec description professionnelle et specs ;
 * - catégorie : Informatique > Accessoires et Périphériques.
 *
 * Usage : node scripts/add-pc-chargers.mjs
 */
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.SITE_URL || "https://www.elitetech.tn";
const IMAGES_DIR = path.join(process.env.TEMP || "", "opencode", "chargers");
const CATEGORY_ID = "cmvmhxpgw0004kd8isgr95d7h"; // Informatique > Accessoires et Périphériques

// Charge les variables locales (identifiants admin + base).
for (const line of fs.readFileSync(path.join(process.cwd(), ".env.local"), "utf8").split(/\r?\n/)) {
  const match = line.match(/^([A-Za-z0-9_]+)=(.*)$/);
  if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^"|"$/g, "");
}

const PRODUCTS = [
  {
    sku: "PC-DELL-45W",
    slug: "chargeur-pc-dell-45w",
    name: "Chargeur PC Dell 45W (19.5V - 2.31A)",
    file: "dell.jpeg",
    description:
      "Le chargeur PC Dell 45 W délivre une alimentation stable de 19,5 V – 2,31 A à votre ordinateur portable Dell. Son format compact et ses composants de qualité en font l'accessoire idéal au bureau comme en déplacement. Embout rond 4,5 × 3,0 mm, entrée universelle 100–240 V et protections intégrées contre les surtensions. Produit neuf et garanti.",
    specs: {
      Puissance: "45 W",
      Sortie: "19,5 V – 2,31 A",
      Entrée: "AC 100–240 V (50–60 Hz)",
      Embout: "4,5 × 3,0 mm",
      Compatibilité: "Ordinateurs portables Dell (embout 4,5 × 3,0 mm)",
      Couleur: "Noir",
      Garantie: "Produit neuf et garanti",
    },
  },
  {
    sku: "PC-LENOVO-45W",
    slug: "chargeur-pc-lenovo-45w",
    name: "Chargeur PC Lenovo 45W (20V - 2.25A)",
    file: "lenovo.jpeg",
    description:
      "Le chargeur PC Lenovo 45 W fournit une alimentation fiable de 20 V – 2,25 A à votre ordinateur portable Lenovo. Son connecteur rectangulaire USB Pin assure une connexion ferme et une recharge régulière. Compact et robuste, il convient aussi bien au bureau qu'aux déplacements. Entrée universelle 100–240 V. Produit neuf et garanti.",
    specs: {
      Puissance: "45 W",
      Sortie: "20 V – 2,25 A",
      Entrée: "AC 100–240 V (50–60 Hz)",
      Embout: "USB Pin (carré)",
      Compatibilité: "Ordinateurs portables Lenovo (connecteur USB Pin)",
      Couleur: "Noir",
      Garantie: "Produit neuf et garanti",
    },
  },
  {
    sku: "PC-ACER-45W",
    slug: "chargeur-pc-acer-45w",
    name: "Chargeur PC Acer 45W (19V - 2.37A)",
    file: "acer.jpeg",
    description:
      "Le chargeur PC Acer 45 W (19 V – 2,37 A) au format fin 3,0 × 1,0 mm recharge votre ordinateur portable Acer de manière stable et sécurisée. Léger et compact, il se glisse facilement dans la sacoche pour accompagner vos déplacements. Entrée universelle 100–240 V et protections contre les surtensions. Produit neuf et garanti.",
    specs: {
      Puissance: "45 W",
      Sortie: "19 V – 2,37 A",
      Entrée: "AC 100–240 V (50–60 Hz)",
      Embout: "3,0 × 1,0 mm",
      Compatibilité: "Ordinateurs portables Acer (embout 3,0 × 1,0 mm)",
      Couleur: "Noir",
      Garantie: "Produit neuf et garanti",
    },
  },
  {
    sku: "PC-ASUS-45W-33W",
    slug: "chargeur-pc-asus-45w-33w",
    name: "Chargeur PC Asus 45W / 33W (19V - 2.37A / 1.75A)",
    file: "asus.jpeg",
    description:
      "Le chargeur PC Asus compact (19 V – 2,37 A / 1,75 A) est compatible avec les portables Asus 45 W et 33 W équipés d'un embout 4,0 × 1,35 mm. Il assure une alimentation stable au quotidien, à la maison comme en déplacement. Entrée universelle 100–240 V et protections intégrées. Produit neuf et garanti.",
    specs: {
      Puissance: "45 W / 33 W",
      Sortie: "19 V – 2,37 A / 1,75 A",
      Entrée: "AC 100–240 V (50–60 Hz)",
      Embout: "4,0 × 1,35 mm",
      Compatibilité: "Ordinateurs portables Asus 45 W / 33 W (embout 4,0 × 1,35 mm)",
      Couleur: "Noir",
      Garantie: "Produit neuf et garanti",
    },
  },
];

async function login() {
  const res = await fetch(`${BASE}/api/admin/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    }),
  });
  if (!res.ok) throw new Error(`Connexion admin refusée (${res.status}).`);
  const cookie = (res.headers.getSetCookie?.() || []).map((value) => value.split(";")[0]).join("; ");
  if (!cookie) throw new Error("Cookie de session admin absent.");
  return cookie;
}

async function upload(cookie, filePath, filename) {
  const buffer = fs.readFileSync(filePath);
  const form = new FormData();
  form.append("file", new Blob([buffer], { type: "image/jpeg" }), filename);
  const res = await fetch(`${BASE}/api/admin/upload`, {
    method: "POST",
    headers: { cookie },
    body: form,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) {
    throw new Error(`Upload ${filename} échoué (${res.status}) : ${data.error || "réponse invalide"}`);
  }
  return data.url;
}

async function main() {
  const cookie = await login();
  console.log("Connexion admin OK.");

  for (const product of PRODUCTS) {
    const filePath = path.join(IMAGES_DIR, product.file);
    if (!fs.existsSync(filePath)) throw new Error(`Visuel introuvable : ${filePath}`);
    product.image = await upload(cookie, filePath, `${product.slug}.jpg`);
    console.log(`Visuel envoyé : ${product.slug} -> ${product.image}`);
  }

  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();

  for (const product of PRODUCTS) {
    const existing = await prisma.product.findUnique({ where: { sku: product.sku } });
    const data = {
      name: product.name,
      description: product.description,
      price: 37,
      stock: 5,
      images: [product.image],
      specs: product.specs,
      categoryId: CATEGORY_ID,
      isActive: true,
      isFeatured: true,
    };

    if (existing) {
      await prisma.product.update({ where: { id: existing.id }, data });
      console.log(`Mis à jour : ${product.name} (/produits/${existing.slug})`);
      continue;
    }

    let slug = product.slug;
    let suffix = 2;
    while (await prisma.product.findUnique({ where: { slug } })) {
      slug = `${product.slug}-${suffix++}`;
    }

    const created = await prisma.product.create({
      data: {
        ...data,
        slug,
        sku: product.sku,
        purchasePrice: 0,
        sellerCommission: 0,
      },
    });
    console.log(`Créé : ${created.name} (/produits/${created.slug})`);
  }

  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
