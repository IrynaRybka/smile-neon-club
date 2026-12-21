"use client";

import { useState, useMemo, useRef } from "react";
import Image from "next/image";
import { Glasses, ChevronLeft, ChevronRight } from "lucide-react";
import { vrGames, filterTabs, Category } from "@/data/vrGames";

const GAMES_PER_PAGE = 12;

export default function VrGamesPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [flippedIds, setFlippedIds] = useState<Record<number, boolean>>({});
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  const filteredGames = useMemo(() => {
    if (activeCategory === "all") return vrGames;
    return vrGames.filter((game) => game.categories.includes(activeCategory));
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredGames.length / GAMES_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedGames = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * GAMES_PER_PAGE;
    return filteredGames.slice(startIndex, startIndex + GAMES_PER_PAGE);
  }, [filteredGames, safeCurrentPage]);

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    const nextPage = Math.min(Math.max(1, page), totalPages);
    setCurrentPage(nextPage);
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleFlip = (id: number) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_#1e1b4b,_#000000)] text-white px-4 py-10 md:py-14">
      <div className="mx-auto max-w-6xl">
         
         <div className="mb-6 flex justify-center">
  <div
    style={{
      color: "#fde047",
      textShadow: "0 0 18px rgba(250, 204, 21, 0.75)",
    }}
    className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-yellow-300/80 bg-yellow-400/15 px-5 py-2.5 text-center text-lg md:text-3xl font-black uppercase tracking-wider shadow-[0_0_28px_rgba(250,204,21,0.35)]"
  >
    <span className="h-3 w-3 shrink-0 rounded-full bg-yellow-300 shadow-[0_0_12px_#fde047] animate-pulse" />
    СТОРІНКА НА ЕТАПІ РОЗРОБКИ
  </div>
</div>
        {/* Заголовок */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/30 text-fuchsia-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Glasses size={14} />
            Бездротові VR шоломи • Smile Neon Club
          </div>

          <h1 className="text-2xl md:text-4xl font-black tracking-wider bg-gradient-to-r from-white via-fuchsia-300 to-cyan-200 bg-clip-text text-transparent uppercase">
            КАТАЛОГ VR ІГОР
          </h1>
          <p className="text-xs md:text-sm text-slate-300 mt-2">
            Натисніть на картку гри, щоб перевернути її та прочитати опис
          </p>
        </div>

        {/* Кнопки фільтрів */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategoryChange(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-[0_0_18px_rgba(217,70,239,0.45)]"
                    : "bg-[#161233]/80 text-slate-200 border border-white/15 hover:border-cyan-400/60 hover:text-cyan-300"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Якір початку списку ігор та лічильник сторінок */}
        <div
          ref={gridTopRef}
          className="scroll-mt-6 mb-4 flex flex-wrap items-center justify-between gap-2 text-xs md:text-sm text-slate-300"
        >
          <span>
            Знайдено ігор:{" "}
            <strong className="text-cyan-300 font-bold">
              {filteredGames.length}
            </strong>
          </span>
          <span>
            Сторінка{" "}
            <strong className="text-white font-bold">{safeCurrentPage}</strong> з{" "}
            <strong className="text-fuchsia-300 font-bold">{totalPages}</strong>
          </span>
        </div>

        {/* Сітка постерів */}
        {paginatedGames.length === 0 ? (
          <div className="text-center py-14 rounded-2xl border border-white/10 bg-[#161233]/40 text-slate-400 text-sm">
            У цій категорії поки немає доданих ігор.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
              gap: "20px",
            }}
          >
            {paginatedGames.map((game) => {
              const isFlipped = !!flippedIds[game.id];
              const ageLabel =
                "age" in game && typeof game.age === "string" && game.age
                  ? game.age
                  : "уточнюється";

              return (
                <div
                  key={game.id}
                  onClick={() => toggleFlip(game.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleFlip(game.id);
                    }
                  }}
                  style={{
                    height: "220px",
                    cursor: "pointer",
                    perspective: "1000px",
                  }}
                  className="group relative w-full select-none"
                >
                  {/* Внутрішній контейнер, який обертається */}
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                      transformStyle: "preserve-3d",
                      transition:
                        "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                      transform: isFlipped
                        ? "rotateY(180deg)"
                        : "rotateY(0deg)",
                    }}
                  >
                    {/* ПЕРЕДНІЙ БІК */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                      className="w-full h-full overflow-hidden rounded-xl border border-white/15 bg-slate-900 transition-colors duration-300 group-hover:border-cyan-400/70"
                    >
                      <Image
                        src={game.image}
                        alt={game.title}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      <div
                        style={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          bottom: 0,
                          padding: "28px 12px 10px 12px",
                          background:
                            "linear-gradient(to top, rgba(0, 0, 0, 0.92) 0%, rgba(15, 10, 35, 0.78) 65%, rgba(0, 0, 0, 0) 100%)",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "15px",
                            fontWeight: 800,
                            color: "#ffffff",
                            lineHeight: 1.2,
                            textShadow: "0 1px 4px rgba(0,0,0,0.9)",
                          }}
                        >
                          {game.title}
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            fontWeight: 600,
                            color: "#67e8f9",
                            lineHeight: 1.3,
                            marginTop: "3px",
                            textShadow: "0 1px 3px rgba(0,0,0,0.9)",
                          }}
                        >
                          {game.meta}
                        </div>
                      </div>
                    </div>

                    {/* ЗВОРОТНИЙ БІК */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        background:
                          "linear-gradient(145deg, rgba(28, 20, 66, 0.98), rgba(10, 12, 28, 0.98))",
                      }}
                      className="w-full h-full overflow-hidden rounded-xl border border-cyan-400/60 p-4 flex flex-col justify-center shadow-[0_0_25px_rgba(34,211,238,0.2)]"
                    >
                      <h2 className="text-sm md:text-base font-extrabold text-white leading-snug">
                        {game.title}
                      </h2>

                      <p className="text-[11px] text-cyan-300 font-semibold mt-0.5">
                        Рекомендований вік: {ageLabel}
                      </p>

                      <p className="text-xs text-slate-200 leading-relaxed mt-2.5 line-clamp-4">
                        {game.description ||
                          "Опис цієї VR-гри буде додано найближчим часом."}
                      </p>
                      <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                        <span>Клікніть, щоб повернути картку</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Пагінація */}
        {filteredGames.length > 0 && (
          <div className="mt-8 flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handlePageChange(safeCurrentPage - 1)}
                disabled={safeCurrentPage === 1}
                aria-label="Попередня сторінка"
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs md:text-sm font-bold border border-white/15 bg-[#161233]/80 text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
              >
                <ChevronLeft size={16} />
                Назад
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => {
                  const isCurrent = page === safeCurrentPage;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`min-w-[38px] h-9 px-3 rounded-lg text-xs md:text-sm font-bold transition cursor-pointer ${
                        isCurrent
                          ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-[0_0_16px_rgba(217,70,239,0.45)]"
                          : "bg-[#161233]/80 text-slate-200 border border-white/15 hover:border-cyan-400/60 hover:text-cyan-300"
                      }`}
                    >
                      {page}
                    </button>
                  );
                }
              )}

              <button
                type="button"
                onClick={() => handlePageChange(safeCurrentPage + 1)}
                disabled={safeCurrentPage === totalPages}
                aria-label="Наступна сторінка"
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs md:text-sm font-bold border border-white/15 bg-[#161233]/80 text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
              >
                Далі
                <ChevronRight size={16} />
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Сторінка {safeCurrentPage} із {totalPages} (по {GAMES_PER_PAGE} ігор
              на сторінці)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}