"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

type Cat = {
  id: string;
  name: string;
  nameAr: string | null;
  slug: string;
  children: { id: string; name: string; nameAr: string | null; slug: string }[];
};

export default function MobileMenu({
  categories,
  showPromotions = false,
}: {
  categories: Cat[];
  showPromotions?: boolean;
}) {
  const { locale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [openCat, setOpenCat] = useState<string | null>(null);

  return (
    <div className="md:hidden">
      <button
        aria-label="Menu"
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-black/5"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white">
            <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
              <span className="font-sora text-base font-extrabold text-ink">
                {t("all_categories")}
              </span>
              <button onClick={() => setOpen(false)} aria-label="Fermer" className="rounded-full p-1.5 text-ink hover:bg-black/5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-5 py-4">
              <div className="mb-4 grid grid-cols-2 gap-2">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-[#F7F7F8] px-3 py-2.5 text-center text-[13px] font-bold text-ink"
                >
                  {locale === "ar" ? "الرئيسية" : "Accueil"}
                </Link>
                <Link
                  href="/promotions"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-accent px-3 py-2.5 text-center text-[13px] font-bold text-white"
                >
                  {locale === "ar" ? "العروض" : "Promotions"}
                </Link>
              </div>

              <ul className="space-y-1 text-sm">
                {categories.map((cat) => (
                  <li key={cat.id} className="border-b border-black/5 pb-1">
                    <button
                      className="flex w-full items-center justify-between rounded-lg px-2 py-2.5 text-left font-bold text-ink hover:bg-black/5"
                      onClick={() => setOpenCat(openCat === cat.id ? null : cat.id)}
                    >
                      {locale === "ar" && cat.nameAr ? cat.nameAr : cat.name}
                      <span className="text-ink/40">{openCat === cat.id ? "−" : "+"}</span>
                    </button>
                    {openCat === cat.id && (
                      <div className="ml-3 flex flex-col pb-1">
                        <Link
                          href={`/categories/${cat.slug}`}
                          onClick={() => setOpen(false)}
                          className="rounded px-2 py-1.5 text-xs font-semibold text-accent hover:bg-black/5"
                        >
                          {t("all_categories")}
                        </Link>
                        {cat.children.map((sub) => (
                          <Link
                            key={sub.id}
                            href={`/categories/${cat.slug}/${sub.slug}`}
                            onClick={() => setOpen(false)}
                            className="rounded px-2 py-1.5 text-xs text-ink/70 hover:bg-black/5"
                          >
                            {locale === "ar" && sub.nameAr ? sub.nameAr : sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
                {showPromotions && (
                  <li className="border-b border-black/5 pb-1">
                    <Link href="/promotions" onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2.5 font-bold text-accent hover:bg-black/5">
                      Promotions
                    </Link>
                  </li>
                )}
                <li>
                  <Link href="/reparation" onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2.5 font-bold text-ink hover:bg-black/5">
                    Réparation
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex-1 bg-black/45 backdrop-blur-[1px]" onClick={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}
