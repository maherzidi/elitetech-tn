"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

type Cat = {
  id: string;
  name: string;
  nameAr: string | null;
  slug: string;
  children: { id: string; name: string; nameAr: string | null; slug: string }[];
};

type NavIcon = "home" | "phone" | "laptop" | "chip" | "headset" | "wrench" | "tag";

const LINKS: { href: string; label: string; labelAr: string; icon: NavIcon }[] = [
  { href: "/", label: "Accueil", labelAr: "الرئيسية", icon: "home" },
  {
    href: "/categories/telephonie-tablette/telephonie-tablette-smartphone",
    label: "Smartphones",
    labelAr: "الهواتف",
    icon: "phone",
  },
  {
    href: "/categories/informatique/informatique-ordinateur-portable",
    label: "Ordinateurs",
    labelAr: "الحواسيب",
    icon: "laptop",
  },
  {
    href: "/categories/informatique/informatique-composant-informatique",
    label: "Composants",
    labelAr: "المكونات",
    icon: "chip",
  },
  {
    href: "/categories/telephonie-tablette/telephonie-tablette-accessoires-telephones",
    label: "Accessoires",
    labelAr: "الإكسسوارات",
    icon: "headset",
  },
  { href: "/reparation", label: "Réparation", labelAr: "الإصلاح", icon: "wrench" },
  { href: "/promotions", label: "Promotions", labelAr: "العروض", icon: "tag" },
];

function Icon({ name, className = "h-5 w-5" }: { name: NavIcon; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 1.7,
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "home":
      return (
        <svg {...common}>
          <path d="m3.5 10.5 8.5-7 8.5 7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.5 9.5V20h13V9.5M9.8 20v-5.6h4.4V20" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <rect x="7" y="2.5" width="10" height="19" rx="2.4" />
          <path d="M10.5 5.2h3" strokeLinecap="round" />
          <circle cx="12" cy="18.7" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );
    case "laptop":
      return (
        <svg {...common}>
          <rect x="4.5" y="5" width="15" height="10.5" rx="1.6" />
          <path d="M2 19h20M9.5 19l.6-1.4h3.8l.6 1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "chip":
      return (
        <svg {...common}>
          <rect x="6.5" y="6.5" width="11" height="11" rx="1.6" />
          <path d="M9.5 2.5v2M14.5 2.5v2M9.5 19.5v2M14.5 19.5v2M2.5 9.5h2M2.5 14.5h2M19.5 9.5h2M19.5 14.5h2" strokeLinecap="round" />
          <rect x="10" y="10" width="4" height="4" rx="0.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "headset":
      return (
        <svg {...common}>
          <path d="M4 14v-2a8 8 0 0 1 16 0v2" strokeLinecap="round" />
          <rect x="2.5" y="13.5" width="4.2" height="6.5" rx="2" />
          <rect x="17.3" y="13.5" width="4.2" height="6.5" rx="2" />
          <path d="M20 20a4 4 0 0 1-4 2h-2" strokeLinecap="round" />
        </svg>
      );
    case "wrench":
      return (
        <svg {...common}>
          <path d="M14.5 6.5a4.5 4.5 0 0 1 6 5.8l-9.2 9.2a2.3 2.3 0 0 1-3.2-3.2l9.2-9.2a4.5 4.5 0 0 0-2.8-2.6Z" strokeLinejoin="round" />
          <path d="m5 5 2.6 2.6M4 8.4 7.4 5" strokeLinecap="round" />
        </svg>
      );
    case "tag":
      return (
        <svg {...common}>
          <path d="M11.3 3.5H20v8.7L11 21.2a1.6 1.6 0 0 1-2.2 0l-6-6a1.6 1.6 0 0 1 0-2.2l8.5-9.5Z" strokeLinejoin="round" />
          <circle cx="16.4" cy="7.6" r="1.5" />
        </svg>
      );
  }
}

export default function CategoryNav({
  categories,
}: {
  categories: Cat[];
  showPromotions?: boolean;
}) {
  const { locale } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isArabic = locale === "ar";
  // Les promotions font partie du menu principal, meme quand aucune remise
  // n'est active : la page /promotions reste accessible et alimentee par le site.

  return (
    <nav className="hidden border-t border-black/5 bg-white md:block">
      <div className="container-page flex items-center gap-2 py-2">
        <div
          className="relative"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-accent px-3 text-[12.5px] font-bold text-white shadow-sm transition hover:bg-accent-dark xl:gap-2.5 xl:px-5 xl:text-[13px]"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" strokeLinecap="round" />
            </svg>
            <span className="xl:hidden">{isArabic ? "الفئات" : "Catégories"}</span>
            <span className="hidden lg:inline">{isArabic ? "كل الفئات" : "Toutes les catégories"}</span>
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {open && categories.length > 0 && (
            <div className="absolute left-0 top-full z-50 w-[min(920px,90vw)] overflow-hidden rounded-b-2xl border border-black/5 bg-white p-6 shadow-2xl">
              <div className="grid grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4">
                {categories.map((cat) => (
                  <div key={cat.id}>
                    <Link
                      href={`/categories/${cat.slug}`}
                      onClick={() => setOpen(false)}
                      className="block text-[13px] font-bold text-ink transition hover:text-accent"
                    >
                      {isArabic && cat.nameAr ? cat.nameAr : cat.name}
                    </Link>
                    {cat.children.length > 0 && (
                      <ul className="mt-2 space-y-1.5">
                        {cat.children.slice(0, 5).map((sub) => (
                          <li key={sub.id}>
                            <Link
                              href={`/categories/${cat.slug}/${sub.slug}`}
                              onClick={() => setOpen(false)}
                              className="block text-xs text-ink/60 transition hover:text-accent"
                            >
                              {isArabic && sub.nameAr ? sub.nameAr : sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative min-w-0 flex-1">
          <ul className="no-scrollbar flex items-stretch overflow-x-auto">
            {LINKS.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href} className="shrink-0">
                  <Link
                    href={link.href}
                    className={`relative flex h-11 items-center gap-1.5 px-2 text-[12px] font-bold transition xl:gap-2 xl:px-4 xl:text-[13px] ${
                      active ? "text-accent" : "text-ink hover:text-accent"
                    }`}
                  >
                    <Icon name={link.icon} className="hidden h-5 w-5 xl:block" />
                    {isArabic ? link.labelAr : link.label}
                    {active && (
                      <span className="absolute inset-x-2.5 bottom-0 h-[3px] rounded-full bg-accent xl:inset-x-4" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent xl:hidden"
          />
        </div>
      </div>
    </nav>
  );
}


