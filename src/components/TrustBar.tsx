"use client";

import { useLanguage } from "./LanguageProvider";

const ITEMS = [
  {
    fr: "Livraison Rapide",
    ar: "توصيل سريع",
    subFr: "Dans toute la Tunisie",
    subAr: "في كل تونس",
    icon: "truck",
  },
  {
    fr: "Produits Garantis",
    ar: "منتجات مضمونة",
    subFr: "Qualité Assurée",
    subAr: "جودة مضمونة",
    icon: "shield",
  },
  {
    fr: "Support Technique",
    ar: "دعم تقني",
    subFr: "À votre service",
    subAr: "في خدمتكم",
    icon: "headset",
  },
  {
    fr: "Retour Facile",
    ar: "إرجاع سهل",
    subFr: "Sous 7 jours",
    subAr: "خلال 7 أيام",
    icon: "return",
  },
  {
    fr: "Offres Exclusives",
    ar: "عروض حصرية",
    subFr: "Ne les manquez pas",
    subAr: "لا تفوتوها",
    icon: "gift",
  },
];

function TrustIcon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 1.8,
    className: "h-7 w-7",
    "aria-hidden": true,
  };

  switch (name) {
    case "truck":
      return (
        <svg {...common}>
          <path d="M2.5 6.5h10v10h-10zM12.5 9.5h4l3 3v4h-7" strokeLinejoin="round" />
          <circle cx="6" cy="18" r="1.8" />
          <circle cx="16.5" cy="18" r="1.8" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 2.8 4.8 5.6v5.7c0 4.5 3 8.1 7.2 9.7 4.2-1.6 7.2-5.2 7.2-9.7V5.6L12 2.8Z" strokeLinejoin="round" />
          <path d="m8.8 11.8 2.2 2.2 4.4-4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "headset":
      return (
        <svg {...common}>
          <path d="M4 14v-2a8 8 0 0 1 16 0v2" strokeLinecap="round" />
          <rect x="2.6" y="13.6" width="4" height="6.2" rx="2" />
          <rect x="17.4" y="13.6" width="4" height="6.2" rx="2" />
          <path d="M20 20a4 4 0 0 1-4 2h-2" strokeLinecap="round" />
        </svg>
      );
    case "return":
      return (
        <svg {...common}>
          <path d="M4.5 9.5A8 8 0 1 1 4 14" strokeLinecap="round" />
          <path d="M4.5 4v5.5H10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M3.5 9.5h17v10a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-10ZM3 9.5h18L18.7 4a1.5 1.5 0 0 0-1.4-.9H6.7A1.5 1.5 0 0 0 5.3 4L3 9.5Z" strokeLinejoin="round" />
          <path d="M12 9.5v11.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function TrustBar() {
  const { locale } = useLanguage();
  const isArabic = locale === "ar";

  return (
    <div className="grid grid-cols-2 gap-y-5 rounded-2xl border border-black/5 bg-white px-4 py-5 shadow-sm sm:grid-cols-3 lg:grid-cols-5 lg:gap-y-0 lg:px-2 lg:py-4">
      {ITEMS.map((item, index) => (
        <div
          key={item.icon}
          className={`flex items-center gap-2.5 px-1.5 lg:justify-center lg:px-3 ${
            index > 0 ? "lg:border-l lg:border-black/10" : ""
          }`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-accent lg:h-9 lg:w-9">
            <TrustIcon name={item.icon} />
          </span>
          <div className="leading-tight">
            <p className="text-[12px] font-bold text-ink">{isArabic ? item.ar : item.fr}</p>
            <p className="text-[10.5px] text-ink/50">{isArabic ? item.subAr : item.subFr}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
