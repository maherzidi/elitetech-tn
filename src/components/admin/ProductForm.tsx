"use client";

import { useRef, useState } from "react";

type Category = { id: string; name: string; parent: { name: string } | null };

const MAX_PHOTOS = 8;
const PLACEHOLDER = "/images/placeholder-product.svg";

type ProductFormProps = {
  action: (formData: FormData) => Promise<void>;
  categories: Category[];
  product?: {
    name: string;
    nameAr: string | null;
    sku: string;
    description: string | null;
    price: number;
    purchasePrice: number;
    comparePrice: number | null;
    stock: number;
    categoryId: string | null;
    isFeatured: boolean;
    isActive: boolean;
    sellerCommission?: number;
    colors?: string[];
    images?: string[];
  };
};

/** Redimensionne et compresse la photo dans le navigateur avant l'envoi. */
async function compressImage(file: File): Promise<File> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Impossible de lire la photo."));
    reader.readAsDataURL(file);
  });

  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Photo illisible."));
    img.src = dataUrl;
  });

  const maxSide = 1200;
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return file;

  // Fond blanc : évite le noir sur les PNG transparents convertis en JPEG.
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(image, 0, 0, width, height);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.8),
  );
  if (!blob) return file;

  return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
}

async function uploadPhoto(file: File): Promise<string> {
  const compressed = await compressImage(file);
  const body = new FormData();
  body.append("file", compressed);

  const res = await fetch("/api/admin/upload", { method: "POST", body });
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !data.url) {
    throw new Error(data.error || "Échec de l'envoi de la photo.");
  }
  return data.url;
}

export default function ProductForm({ action, categories, product }: ProductFormProps) {
  const [images, setImages] = useState<string[]>(
    (product?.images ?? []).filter((image) => image && image !== PLACEHOLDER),
  );
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError(null);

    const room = MAX_PHOTOS - images.length;
    if (room <= 0) {
      setError(`Maximum ${MAX_PHOTOS} photos par produit.`);
      return;
    }

    const selected = Array.from(files).slice(0, room);
    setUploading(true);
    const added: string[] = [];
    for (const file of selected) {
      try {
        added.push(await uploadPhoto(file));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Échec de l'envoi de la photo.");
      }
    }
    if (added.length > 0) setImages((prev) => [...prev, ...added]);
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  function moveImage(index: number, direction: -1 | 1) {
    setImages((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  return (
    <form action={action} className="card space-y-4 p-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Nom du produit (FR) *</label>
          <input
            name="name"
            required
            defaultValue={product?.name}
            className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Nom du produit (AR)</label>
          <input
            name="nameAr"
            dir="rtl"
            defaultValue={product?.nameAr || ""}
            className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">SKU / Référence *</label>
          <input
            name="sku"
            required
            defaultValue={product?.sku}
            className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Catégorie</label>
          <select
            name="categoryId"
            defaultValue={product?.categoryId || ""}
            className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">— Aucune —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.parent ? `${c.parent.name} > ${c.name}` : c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-ink">Description</label>
        <textarea
          name="description"
          rows={4}
          defaultValue={product?.description || ""}
          className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-ink">
          Coloris proposés au client
        </label>
        <input
          name="colors"
          defaultValue={(product?.colors || []).join(", ")}
          placeholder="Ex : Noir, Blanc, Bleu"
          className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <p className="mt-1 text-xs text-ink/40">
          Séparés par une virgule. Dès qu&apos;il y a plusieurs coloris, le client choisit directement depuis la
          fiche et la carte produit avant d&apos;ajouter au panier. Laisser vide si le produit n&apos;a qu&apos;une
          seule couleur.
        </p>
      </div>

      <div className="rounded-md border border-black/10 p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-medium text-ink">Photos du produit</p>
            <p className="text-xs text-ink/40">
              Ajoute jusqu&apos;à {MAX_PHOTOS} photos. La première sert de visuel principal.
            </p>
          </div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading || images.length >= MAX_PHOTOS}
            className="btn-primary disabled:opacity-50"
          >
            {uploading ? "Envoi en cours…" : "+ Ajouter des photos"}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        {error && <p className="mb-2 text-sm text-red-500">{error}</p>}

        {images.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {images.map((image, index) => (
              <div key={`${image.slice(0, 40)}-${index}`} className="group relative overflow-hidden rounded-md border border-black/10 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={`Photo ${index + 1}`} className="aspect-square w-full object-contain p-2" />
                {index === 0 && (
                  <span className="absolute left-1 top-1 rounded bg-navy-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    Principale
                  </span>
                )}
                <div className="absolute inset-x-1 bottom-1 flex items-center justify-between gap-1">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => moveImage(index, -1)}
                      disabled={index === 0}
                      className="rounded bg-white/90 px-1.5 py-0.5 text-xs shadow disabled:opacity-30"
                      aria-label="Déplacer à gauche"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => moveImage(index, 1)}
                      disabled={index === images.length - 1}
                      className="rounded bg-white/90 px-1.5 py-0.5 text-xs shadow disabled:opacity-30"
                      aria-label="Déplacer à droite"
                    >
                      →
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="rounded bg-red-500 px-1.5 py-0.5 text-xs font-medium text-white shadow"
                  >
                    Retirer
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded border border-dashed border-black/15 p-6 text-center text-sm text-ink/40">
            Aucune photo pour le moment. Clique sur « Ajouter des photos » pour choisir une ou plusieurs images.
          </p>
        )}

        <input type="hidden" name="images" value={JSON.stringify(images)} />
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Prix d&apos;achat</label>
          <input
            type="number"
            step="0.001"
            name="purchasePrice"
            defaultValue={product?.purchasePrice}
            className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Prix de vente *</label>
          <input
            type="number"
            step="0.001"
            required
            name="price"
            defaultValue={product?.price}
            className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Prix barré (promo)</label>
          <input
            type="number"
            step="0.001"
            name="comparePrice"
            defaultValue={product?.comparePrice || ""}
            className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Stock *</label>
          <input
            type="number"
            required
            name="stock"
            defaultValue={product?.stock ?? 0}
            className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-ink">Commission vendeur (DT)</label>
          <input
            type="number"
            step="0.001"
            name="sellerCommission"
            defaultValue={product?.sellerCommission ?? 0}
            className="w-full rounded-md border border-black/10 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <p className="mt-1 text-xs text-ink/40">Programme Vendeur : gain versé si acheté via un code, en ligne.</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isFeatured" defaultChecked={product?.isFeatured} />
          Mettre en avant sur la page d&apos;accueil
        </label>
        {product && (
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="isActive" defaultChecked={product?.isActive} />
            Produit actif (visible sur le site)
          </label>
        )}
      </div>

      <button type="submit" disabled={uploading} className="btn-primary disabled:opacity-50">
        {uploading ? "Envoi des photos…" : "Enregistrer"}
      </button>
    </form>
  );
}
