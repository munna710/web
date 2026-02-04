"use client";

import { Star, Tv, Music } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

/* ===================== TYPES ===================== */

interface AniListMedia {
  title?: string | { romaji?: string; english?: string; native?: string };
  coverImage?: string | { large?: string; medium?: string; color?: string };
  episodes?: number;
  averageScore?: number;
  genres?: string[];
}

interface AniListRecommendation {
  rating?: number;
  mediaRecommendation?: AniListMedia;
}

interface AnimeItem {
  title?: string | { romaji?: string; english?: string; native?: string };
  coverImage?: string | { large?: string; medium?: string; color?: string };
  episodes?: number;
  score?: number;
  averageScore?: number;
  genres?: string[];
  rating?: number;
}

/** 🔥 CHANGE #1: add `title` prop */
interface AnimeRecommendationGridProps {
  title?: string; // 👈 NEW
  recommendations?: AniListRecommendation[];
  animeList?: AnimeItem[];
}

/* ===================== CARD ===================== */

function AnimeRecommendationCard({ anime }: { anime: AnimeItem }) {
  const [imageError, setImageError] = useState(false);

  const title =
    typeof anime.title === "string"
      ? anime.title
      : anime.title?.english || anime.title?.romaji || "Unknown Anime";

  const imageUrl =
    typeof anime.coverImage === "string"
      ? anime.coverImage
      : anime.coverImage?.medium || anime.coverImage?.large || "";

  const scoreRaw = anime.score ?? anime.averageScore;
  const score = scoreRaw ? (scoreRaw > 10 ? scoreRaw / 10 : scoreRaw) : null;

  return (
    <div className="group cursor-pointer">
      <div className="relative z-10 overflow-hidden cursor-pointer rounded-xl border-4 border-white transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-2.5">
        <div className="relative h-48 overflow-hidden">
          {!imageError && imageUrl ? (
            <>
              <img
                src={imageUrl}
                alt={title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={() => setImageError(true)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />

              {score && (
                <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/80 px-2 py-1">
                  <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-bold text-white">
                    {score.toFixed(1)}
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="flex h-full items-center justify-center bg-black">
              <Music className="h-8 w-8 text-gray-500" />
            </div>
          )}
        </div>

        <div className="p-3">
          <h3 className="mb-2 line-clamp-1 text-sm font-bold text-white">
            {title}
          </h3>

          <div className="flex items-center justify-between">
            {anime.episodes && (
              <div className="flex items-center gap-1 text-xs text-gray-300">
                <Tv className="h-3 w-3" />
                {anime.episodes}
              </div>
            )}

            <div className="flex gap-1">
              {anime.genres?.slice(0, 3).map((g) => (
                <span
                  key={g}
                  className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-gray-300"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== GRID ===================== */

export default function AnimeRecommendationGrid({
  title = "Recommended Anime", // 👈 CHANGE #2: default title
  recommendations,
  animeList,
}: AnimeRecommendationGridProps) {
  /** Step 1: Normalize incoming data */
  const computedList = useMemo<AnimeItem[]>(() => {
    if (animeList?.length) return animeList;

    if (recommendations?.length) {
      return recommendations
        .filter((r) => r.mediaRecommendation)
        .map((r) => ({
          ...r.mediaRecommendation!,
          rating: r.rating,
        }));
    }

    return [];
  }, [animeList, recommendations]);

  /** Step 2: LOCK the first valid list */
  const [lockedList, setLockedList] = useState<AnimeItem[]>([]);

  useEffect(() => {
    if (lockedList.length === 0 && computedList.length > 0) {
      setLockedList(computedList);
    }
  }, [computedList, lockedList.length]);

  const finalList = lockedList.length ? lockedList : computedList;

  if (finalList.length === 0) {
    return (
      <div className="py-12 text-center text-gray-400">
        No anime recommendations available
      </div>
    );
  }

  return (
    <div className="container mx-auto rounded-xl bg-[#1a1a2e] px-4 py-8">
      {/* 🔥 CHANGE #3: dynamic heading */}
      <h2 className="mb-6 text-2xl font-bold text-white">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {finalList.map((anime, i) => (
          <AnimeRecommendationCard key={i} anime={anime} />
        ))}
      </div>
    </div>
  );
}
