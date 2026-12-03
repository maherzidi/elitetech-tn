import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { getAdminSession } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 6 * 1024 * 1024; // 6 Mo par photo (déjà compressée côté client)
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]);

const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

/**
 * Upload d'une photo produit depuis l'administration.
 *
 * - Si `BLOB_READ_WRITE_TOKEN` est configuré (Vercel Blob), la photo est
 *   stockée sur le CDN et on renvoie son URL publique.
 * - Sinon, on renvoie une data URL (l'image est déjà compressée côté client
 *   par ProductForm). Ça permet d'ajouter des photos sans service externe,
 *   l'URL étant enregistrée directement dans `Product.images`.
 */
export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Aucun fichier reçu." }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ error: "Format d'image non supporté." }, { status: 415 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Photo trop lourde (6 Mo max)." }, { status: 413 });
  }

  const ext = EXT[file.type] ?? "jpg";

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blob = await put(`produits/${Date.now()}-${crypto.randomUUID()}.${ext}`, file, {
        access: "public",
        addRandomSuffix: true,
        contentType: file.type,
      });
      return NextResponse.json({ url: blob.url });
    } catch (error) {
      console.error("Upload Blob impossible", error);
      return NextResponse.json({ error: "Échec de l'envoi de la photo." }, { status: 502 });
    }
  }

  // Repli sans service externe : data URL stockée dans la base.
  const buffer = Buffer.from(await file.arrayBuffer());
  return NextResponse.json({ url: `data:${file.type};base64,${buffer.toString("base64")}` });
}
