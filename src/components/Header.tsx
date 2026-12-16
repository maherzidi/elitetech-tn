import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import CartIcon from "./CartIcon";
import LanguageSwitcher from "./LanguageSwitcher";
import SearchBar from "./SearchBar";
import CategoryNav from "./CategoryNav";
import MobileMenu from "./MobileMenu";
import { hasActivePromotions } from "@/lib/promotions";

const SHOP_PHONE = process.env.NEXT_PUBLIC_SHOP_PHONE || "+21652322608";
const SHOP_WHATSAPP = process.env.NEXT_PUBLIC_SHOP_WHATSAPP || "21652322608";

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/elitetech.tn",
    path: "M13.5 21v-7.2h2.42l.36-2.8H13.5V9.2c0-.81.23-1.36 1.39-1.36h1.48V5.33c-.26-.03-1.14-.11-2.17-.11-2.15 0-3.62 1.31-3.62 3.72v2.06H8.14v2.8h2.44V21h2.92Z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/elitetech.tn",
    path: "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.08 1.08 0 1 1-2.16 0 1.08 1.08 0 0 1 2.16 0ZM21 8.9c-.05-1.5-.4-2.83-1.5-3.93S17.1 3.5 15.6 3.45C14.07 3.36 9.93 3.36 8.4 3.45c-1.5.05-2.82.4-3.92 1.5S3.05 7.4 3 8.9c-.09 1.53-.09 5.67 0 7.2.05 1.5.4 2.83 1.5 3.93s2.42 1.45 3.92 1.5c1.53.09 5.67.09 7.2 0 1.5-.05 2.83-.4 3.93-1.5s1.45-2.42 1.5-3.92c.09-1.53.09-5.67 0-7.2Zm-2.05 8.73a3.13 3.13 0 0 1-1.76 1.76c-1.22.48-4.11.37-5.46.37s-4.25.1-5.46-.37a3.13 3.13 0 0 1-1.76-1.76c-.48-1.22-.37-4.11-.37-5.46s-.1-4.25.37-5.46A3.13 3.13 0 0 1 6.25 4.95c1.22-.48 4.11-.37 5.46-.37s4.25-.1 5.46.37a3.13 3.13 0 0 1 1.76 1.76c.48 1.22.37 4.11.37 5.46s.1 4.25-.37 5.46Z",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@elitetech.tn",
    path: "M16.6 5.2a5.3 5.3 0 0 1-1.06-1.7h-2.9v11.2a2.5 2.5 0 1 1-2.5-2.5c.26 0 .5.04.74.11V9.4a5.5 5.5 0 1 0 4.66 5.44V8.5a7.2 7.2 0 0 0 4.06 1.25V6.85a4.2 4.2 0 0 1-3-1.65Z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@elitetech.tn",
    path: "M21.6 8.1s-.2-1.4-.8-2c-.75-.8-1.6-.8-2-.85C15.9 5 12 5 12 5h-.01s-3.9 0-6.8.25c-.4.05-1.25.05-2 .85-.6.6-.8 2-.8 2S2 9.75 2 11.4v1.2c0 1.65 0 3.3.2 3.3s.2 1.4.8 2c.75.8 1.75.77 2.2.86 1.6.15 6.8.2 6.8.2s3.9 0 6.8-.26c.4-.05 1.25-.06 2-.85.6-.6.8-2 .8-2s.2-1.65.2-3.3v-1.2c0-1.65-.2-3.3-.2-3.3Zm-11.6 6.7V9.6l5.4 2.6-5.4 2.6Z",
  },
];

export default async function Header() {
  const [categories, activeCounts, showPromotions] = await Promise.all([
    prisma.category.findMany({
      where: { parentId: null, isActive: true },
      orderBy: { order: "asc" },
      include: {
        children: {
          where: { isActive: true },
          orderBy: { order: "asc" },
          select: { id: true, name: true, nameAr: true, slug: true },
        },
      },
    }),
    prisma.product.groupBy({
      by: ["categoryId"],
      where: { isActive: true },
      _count: { _all: true },
    }),
    hasActivePromotions(),
  ]);

  const countByCategory = new Map(
    activeCounts.map((row) => [row.categoryId, row._count._all]),
  );

  // On garde les rayons vides hors du menu, mais on affiche toutes les
  // sous-categories d'un rayon actif pour rendre la structure visible.
  const navCategories = categories
    .map((category) => ({ ...category }))
    .filter(
      (category) =>
        category.slug !== "divers" &&
        (category.children.length > 0 || countByCategory.get(category.id)),
    );

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]">
      {/* Barre du haut */}
      <div className="bg-[#0E0E0F] text-white/80">
        <div className="container-page flex h-10 items-center justify-between gap-3 text-[11.5px] sm:text-xs">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
              </svg>
              Avenue Taieb Azabi 8050 Hammamet
            </span>
            <a href={`tel:${SHOP_PHONE}`} className="inline-flex items-center gap-1.5 whitespace-nowrap transition hover:text-white">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.58 3.6a1 1 0 0 1-.25 1l-2.23 2.2Z" />
              </svg>
              +216 52 322 608
            </a>
            <a href="https://www.elitetech.tn" className="hidden items-center gap-1.5 transition hover:text-white md:inline-flex">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.4 2.5 3.6 5.6 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.6-3.6-9S9.6 5.5 12 3Z" />
              </svg>
              www.elitetech.tn
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden items-center gap-2.5 md:flex">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-white/75 transition hover:text-accent"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
              <span className="mx-1 h-4 w-px bg-white/15" aria-hidden="true" />
            </div>
            <LanguageSwitcher />
            <Link href="/vendeur-connexion" className="hidden items-center gap-1.5 whitespace-nowrap transition hover:text-white sm:inline-flex">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <circle cx="12" cy="8" r="3.4" />
                <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" strokeLinecap="round" />
              </svg>
              Se connecter
            </Link>
            <CartIcon />
          </div>
        </div>
      </div>

      {/* Bandeau principal */}
      <div className="container-page flex items-center gap-3 py-3 sm:gap-5 lg:py-4">
        <MobileMenu categories={navCategories as any} />

        <Link href="/" className="shrink-0" aria-label="EliteTech — Accueil">
          <Image
            src="/images/logo-dark.png"
            alt="EliteTech"
            width={1155}
            height={238}
            className="h-9 w-auto object-contain sm:h-11 lg:h-12"
            priority
          />
          <span className="mt-0.5 block text-center text-[8.5px] font-medium italic leading-none tracking-wide text-ink/55 sm:text-[10px]">
            Innovation à portée de main
          </span>
        </Link>

        <div className="hidden flex-1 md:block">
          <SearchBar />
        </div>

        <div className="ml-auto hidden items-center gap-6 xl:flex">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full text-ink">
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M4 13a8 8 0 0 1 16 0" strokeLinecap="round" />
                <rect x="2.5" y="13" width="4.2" height="7" rx="2" />
                <rect x="17.3" y="13" width="4.2" height="7" rx="2" />
                <path d="M20 20a4 4 0 0 1-4 2h-2" strokeLinecap="round" />
              </svg>
            </span>
            <div className="leading-tight">
              <p className="text-[13px] font-bold text-ink">Service Client</p>
              <p className="text-[11.5px] text-ink/55">Toujours à votre écoute</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full text-ink">
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M12 2.5 4.5 5.4v6c0 4.7 3.2 8.5 7.5 10.1 4.3-1.6 7.5-5.4 7.5-10.1v-6L12 2.5Z" strokeLinejoin="round" />
                <path d="m8.6 11.8 2.3 2.3 4.6-4.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="leading-tight">
              <p className="text-[13px] font-bold text-ink">Paiement Sécurisé</p>
              <p className="text-[11.5px] text-ink/55">Achetez en confiance</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page pb-3 md:hidden">
        <SearchBar />
      </div>

      <CategoryNav categories={navCategories as any} showPromotions={showPromotions} />
    </header>
  );
}
