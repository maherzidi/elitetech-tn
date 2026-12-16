"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";

export default function SearchBar() {
  const router = useRouter();
  const { t } = useLanguage();
  const [q, setQ] = useState("");

  // Conserve le mot-cle affiche apres une recherche (le champ est dans le
  // header, il est remonte a chaque navigation).
  useEffect(() => {
    const current = new URLSearchParams(window.location.search).get("q");
    if (current) setQ(current);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (q.trim()) {
      router.push(`/recherche?q=${encodeURIComponent(q.trim())}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label={t("search_placeholder")}
        placeholder={t("search_placeholder")}
        className="h-11 w-full rounded-full border border-black/10 bg-[#F7F7F8] pl-5 pr-16 text-sm text-ink outline-none transition placeholder:text-ink/40 focus:border-accent/60 focus:bg-white focus:ring-4 focus:ring-accent/10 sm:h-12"
      />
      <button
        type="submit"
        aria-label="Rechercher"
        className="absolute right-1.5 top-1/2 flex h-8 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-white transition hover:bg-accent-dark sm:h-9 sm:w-12"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="11" cy="11" r="6.4" />
          <path d="m16 16 4.2 4.2" strokeLinecap="round" />
        </svg>
      </button>
    </form>
  );
}
