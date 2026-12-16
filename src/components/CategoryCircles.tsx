"use client";

import Link from "next/link";
import { useRef } from "react";
import { useLanguage } from "./LanguageProvider";

type CategoryCircle = {
  labelFr: string;
  labelAr: string;
  href: string;
  icon:
    | "phone"
    | "laptop"
    | "headphones"
    | "watch"
    | "earbuds"
    | "charger"
    | "cable"
    | "chip"
    | "gamepad"
    | "tv";
};

const CATEGORIES: CategoryCircle[] = [
  {
    labelFr: "Smartphones",
    labelAr: "الهواتف",
    href: "/categories/telephonie-tablette/telephonie-tablette-smartphone",
    icon: "phone",
  },
  {
    labelFr: "Ordinateurs",
    labelAr: "الحواسيب",
    href: "/categories/informatique/informatique-ordinateur-portable",
    icon: "laptop",
  },
  {
    labelFr: "Accessoires",
    labelAr: "الإكسسوارات",
    href: "/categories/telephonie-tablette/telephonie-tablette-accessoires-telephones",
    icon: "headphones",
  },
  {
    labelFr: "Montres",
    labelAr: "الساعات",
    href: "/categories/tv-son-photos/tv-son-photos-montres",
    icon: "watch",
  },
  {
    labelFr: "Écouteurs",
    labelAr: "السماعات",
    href: "/categories/tv-son-photos/tv-son-photos-son",
    icon: "earbuds",
  },
  {
    labelFr: "Chargeurs",
    labelAr: "الشواحن",
    href: "/categories/telephonie-tablette/telephonie-tablette-chargeur",
    icon: "charger",
  },
  {
    labelFr: "Câbles",
    labelAr: "الكابلات",
    href: "/categories/reseau-securite/reseau-securite-cables-et-connectiques",
    icon: "cable",
  },
  {
    labelFr: "Composants",
    labelAr: "المكونات",
    href: "/categories/informatique/informatique-composant-informatique",
    icon: "chip",
  },
  {
    labelFr: "Gaming",
    labelAr: "الألعاب",
    href: "/categories/tv-son-photos/tv-son-photos-consoles-jeux",
    icon: "gamepad",
  },
  {
    labelFr: "TV & Audio",
    labelAr: "تلفاز وصوت",
    href: "/categories/tv-son-photos/tv-son-photos-televiseurs",
    icon: "tv",
  },
];

function CircleIcon({ name }: { name: CategoryCircle["icon"] }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-9 w-9",
    "aria-hidden": true,
  };

  switch (name) {
    case "phone":
      return (
        <svg {...common}>
          <rect x="14" y="6" width="20" height="36" rx="4" />
          <path d="M20 11h8" />
          <circle cx="24" cy="36" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "laptop":
      return (
        <svg {...common}>
          <rect x="9" y="12" width="30" height="20" rx="2.5" />
          <path d="M4 38h40M18 38l1-3h10l1 3" />
        </svg>
      );
    case "headphones":
      return (
        <svg {...common}>
          <path d="M9 28v-4a15 15 0 0 1 30 0v4" />
          <rect x="6" y="26" width="8" height="13" rx="4" />
          <rect x="34" y="26" width="8" height="13" rx="4" />
        </svg>
      );
    case "watch":
      return (
        <svg {...common}>
          <rect x="14" y="12" width="20" height="24" rx="5" />
          <path d="M19 12 20 4h8l1 8M19 36l1 8h8l1-8" />
          <path d="M24 19v6l4 2" />
        </svg>
      );
    case "earbuds":
      return (
        <svg {...common}>
          <path d="M14 20a6 6 0 0 1 12 0v8a6 6 0 0 1-12 0v-2h5" />
          <path d="M34 20a6 6 0 0 0-12 0" opacity=".45" />
          <rect x="12" y="28" width="6" height="14" rx="3" />
          <rect x="30" y="28" width="6" height="14" rx="3" />
        </svg>
      );
    case "charger":
      return (
        <svg {...common}>
          <rect x="13" y="14" width="22" height="24" rx="4" />
          <path d="M19 14V7M29 14V7M19 38v5M29 38v5M22 23h4" />
          <circle cx="19" cy="30" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "cable":
      return (
        <svg {...common}>
          <path d="M16 8v8a8 8 0 0 0 16 0V8" />
          <rect x="13" y="4" width="6" height="6" rx="1.5" />
          <rect x="29" y="4" width="6" height="6" rx="1.5" />
          <path d="M24 24v8a6 6 0 0 0 12 0v-4" />
          <rect x="32.5" y="24" width="7" height="7" rx="2" />
        </svg>
      );
    case "chip":
      return (
        <svg {...common}>
          <rect x="13" y="13" width="22" height="22" rx="3" />
          <path d="M19 5v8M29 5v8M19 35v8M29 35v8M5 19h8M5 29h8M35 19h8M35 29h8" />
          <rect x="20" y="20" width="8" height="8" rx="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "gamepad":
      return (
        <svg {...common}>
          <path d="M14 16h20c5 0 8 4 9 9l2 9c1 4-4 7-7 4l-5-5H15l-5 5c-3 3-8 0-7-4l2-9c1-5 4-9 9-9Z" />
          <path d="M18 24h6M21 21v6" />
          <circle cx="31" cy="23" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="35" cy="27" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="6" y="10" width="36" height="24" rx="3" />
          <path d="M18 40h12M24 34v6" />
          <path d="M13 16h6M13 20h10" opacity=".4" />
        </svg>
      );
  }
}

export default function CategoryCircles() {
  const { locale } = useLanguage();
  const isArabic = locale === "ar";
  const track = useRef<HTMLDivElement | null>(null);

  function scroll(direction: number) {
    track.current?.scrollBy({ left: direction * 340, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => scroll(-1)}
        aria-label="Catégories précédentes"
        className="absolute -left-4 top-[44px] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-ink shadow-md transition hover:bg-accent hover:text-white lg:flex"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="m14.5 5-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory gap-1 overflow-x-auto scroll-smooth px-1 pb-1 sm:gap-2"
      >
        {CATEGORIES.map((category) => (
          <Link
            key={category.labelFr}
            href={category.href}
            className="group flex w-[86px] shrink-0 snap-start flex-col items-center gap-2 py-2 text-center sm:w-[104px] lg:w-[calc((100%-9*4px)/10)] lg:min-w-[96px]"
          >
            <span className="flex h-[68px] w-[68px] items-center justify-center rounded-full border border-black/5 bg-[#F6F6F7] text-ink/75 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition duration-300 group-hover:-translate-y-0.5 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:shadow-lg group-hover:shadow-accent/20 sm:h-[82px] sm:w-[82px]">
              <CircleIcon name={category.icon} />
            </span>
            <span className="text-[11.5px] font-semibold text-ink/80 transition group-hover:text-accent sm:text-xs">
              {isArabic ? category.labelAr : category.labelFr}
            </span>
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scroll(1)}
        aria-label="Catégories suivantes"
        className="absolute -right-4 top-[44px] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-ink shadow-md transition hover:bg-accent hover:text-white lg:flex"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="m9.5 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
