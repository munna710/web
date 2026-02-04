"use client";

import { Star, TrendingUp, Flame, Tv, Users, Calendar } from "lucide-react";
import { useState } from "react";

/* ===================== TYPES ===================== */
interface TrendingAnime {
  id?: string | number;
  rank?: number;
  title?: string | { romaji?: string; english?: string; native?: string };
  coverImage?: string | { large?: string; medium?: string; color?: string };
  bannerImage?: string;
  episodes?: number;
  score?: number;
  averageScore?: number;
  popularity?: number;
  trendingRank?: number;
  genres?: string[];
  status?: string;
  season?: string;
  seasonYear?: number;
  format?: string;
  description?: string;
}

interface TrendingAnimeGridProps {
  trendingList?: TrendingAnime[];
  title?: string;
  subtitle?: string;
  maxItems?: number;
}

/* ===================== TRENDING CARD ===================== */
function TrendingAnimeCard({ anime, rank }: { anime: TrendingAnime; rank: number }) {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Extract title
  const title = typeof anime.title === "string" 
    ? anime.title 
    : anime.title?.english || anime.title?.romaji || "Unknown Anime";

  // Extract image URL
  const imageUrl = typeof anime.coverImage === "string"
    ? anime.coverImage
    : anime.coverImage?.medium || anime.coverImage?.large || "";

  // Calculate score
  const scoreRaw = anime.score ?? anime.averageScore;
  const score = scoreRaw ? (scoreRaw > 10 ? scoreRaw / 10 : scoreRaw) : null;

  // Rank badge color
  const getRankColor = (rank: number) => {
    if (rank === 1) return "from-yellow-500 to-amber-500";
    if (rank === 2) return "from-gray-400 to-gray-300";
    if (rank === 3) return "from-amber-700 to-amber-600";
    return "from-purple-600 to-purple-500";
  };

  // Get trending indicator
  const getTrendingIcon = () => {
    if (anime.trendingRank && anime.trendingRank <= 10) return <Flame className="h-3 w-3 text-orange-500" />;
    if (anime.popularity && anime.popularity <= 100) return <TrendingUp className="h-3 w-3 text-green-500" />;
    return null;
  };

  return (
    <div 
      className="relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow effect on hover */}
      <div className={`absolute -inset-0.5 rounded-2xl blur opacity-0 group-hover:opacity-70 transition duration-500 ${
        rank === 1 ? "bg-gradient-to-r from-yellow-500/50 to-amber-500/50" :
        rank === 2 ? "bg-gradient-to-r from-gray-400/50 to-gray-300/50" :
        rank === 3 ? "bg-gradient-to-r from-amber-700/50 to-amber-600/50" :
        "bg-gradient-to-r from-purple-600/50 to-purple-500/50"
      }`} />
      
      {/* Main card */}
      <div className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm rounded-xl border border-gray-700/50 overflow-hidden transition-all duration-300 group-hover:scale-[1.02] group-hover:border-purple-500/50">
        
        {/* Rank badge */}
        <div className={`absolute top-3 left-3 z-20 ${rank <= 3 ? 'animate-pulse' : ''}`}>
          <div className={`flex items-center justify-center h-8 w-8 rounded-full bg-gradient-to-br ${getRankColor(rank)} shadow-lg`}>
            <span className="font-bold text-white text-sm">#{rank}</span>
          </div>
        </div>

        {/* Trending badge */}
        {anime.trendingRank && anime.trendingRank <= 10 && (
          <div className="absolute top-3 right-3 z-20">
            <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-orange-600/90 to-red-600/90 px-3 py-1.5 backdrop-blur-sm">
              <Flame className="h-3 w-3 text-white" />
              <span className="text-xs font-bold text-white">TRENDING</span>
            </div>
          </div>
        )}

        {/* Image section */}
        <div className="relative h-56 overflow-hidden">
          {!imageError && imageUrl ? (
            <>
              <img
                src={imageUrl}
                alt={title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={() => setImageError(true)}
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              
              {/* Score badge */}
              {score && (
                <div className="absolute bottom-3 right-3">
                  <div className="flex items-center gap-1 rounded-full bg-black/80 px-3 py-1.5 backdrop-blur-sm">
                    <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-bold text-white">{score.toFixed(1)}</span>
                  </div>
                </div>
              )}

              {/* Popularity badge */}
              {anime.popularity && (
                <div className="absolute bottom-3 left-3">
                  <div className="flex items-center gap-1 rounded-full bg-black/80 px-3 py-1.5 backdrop-blur-sm">
                    <Users className="h-3 w-3 text-blue-400" />
                    <span className="text-xs font-bold text-white">#{anime.popularity}</span>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
              <div className="text-center">
                <div className={`flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br ${getRankColor(rank)} mx-auto mb-2`}>
                  <span className="font-bold text-white text-lg">#{rank}</span>
                </div>
                <span className="text-sm text-gray-300 line-clamp-2 px-4">{title}</span>
              </div>
            </div>
          )}
        </div>

        {/* Content section */}
        <div className="p-4">
          {/* Title */}
          <h3 className="mb-2 line-clamp-1 text-base font-bold text-white group-hover:text-purple-300 transition-colors">
            {title}
          </h3>

          {/* Metadata row */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {/* Format/Status */}
            {anime.format && (
              <span className="rounded-full bg-blue-500/20 px-2 py-1 text-xs text-blue-300">
                {anime.format}
              </span>
            )}
            
            {/* Season */}
            {anime.season && anime.seasonYear && (
              <span className="flex items-center gap-1 rounded-full bg-green-500/20 px-2 py-1 text-xs text-green-300">
                <Calendar className="h-3 w-3" />
                {anime.season} {anime.seasonYear}
              </span>
            )}
            
            {/* Episodes */}
            {anime.episodes && (
              <span className="flex items-center gap-1 rounded-full bg-purple-500/20 px-2 py-1 text-xs text-purple-300">
                <Tv className="h-3 w-3" />
                {anime.episodes}
              </span>
            )}
          </div>

          {/* Genres */}
          {anime.genres && anime.genres.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {anime.genres.slice(0, 3).map((genre) => (
                <span
                  key={genre}
                  className="rounded bg-white/10 px-2 py-1 text-xs text-gray-300"
                >
                  {genre}
                </span>
              ))}
              {anime.genres.length > 3 && (
                <span className="rounded bg-white/5 px-2 py-1 text-xs text-gray-400">
                  +{anime.genres.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Description preview (on hover) */}
          {isHovered && anime.description && (
            <div className="mt-3 pt-3 border-t border-gray-700/50">
              <p className="text-xs text-gray-400 line-clamp-3">
                {anime.description.replace(/<[^>]*>/g, '')}
              </p>
            </div>
          )}
        </div>

        {/* Progress bar for popularity/trending */}
        <div className="px-4 pb-3">
          <div className="h-1 w-full rounded-full bg-gray-700/50 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-700 ${
                rank === 1 ? 'bg-gradient-to-r from-yellow-500 to-amber-500' :
                rank === 2 ? 'bg-gradient-to-r from-gray-400 to-gray-300' :
                rank === 3 ? 'bg-gradient-to-r from-amber-700 to-amber-600' :
                'bg-gradient-to-r from-purple-600 to-purple-500'
              }`}
              style={{ 
                width: `${Math.max(30, 100 - ((rank - 1) * 7))}%` 
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== TRENDING GRID ===================== */
export default function TrendingAnimeGrid({
  trendingList = [],
  title = "🔥 Trending Now",
  subtitle = "Top trending anime this season",
  maxItems = 9,
}: TrendingAnimeGridProps) {
  // Filter and limit items
  const displayList = trendingList.slice(0, maxItems);

  if (displayList.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 to-black p-8">
        <div className="relative z-10 text-center">
          <Flame className="mx-auto h-12 w-12 text-gray-600 mb-4" />
          <h3 className="mb-2 text-xl font-bold text-white">No Trending Data</h3>
          <p className="text-gray-400">Check back later for trending anime!</p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent animate-pulse" />
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a0a1a] to-[#1a1a2e] p-6">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-purple-500/5" />
      <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <div className="rounded-lg bg-gradient-to-r from-orange-500 to-red-500 p-2">
                <Flame className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">{title}</h2>
            </div>
            <p className="text-gray-400">{subtitle}</p>
          </div>
          
          <div className="rounded-full bg-white/5 px-4 py-2">
            <span className="text-sm text-gray-300">
              Updated just now
            </span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayList.map((anime, index) => (
            <TrendingAnimeCard 
              key={anime.id || index} 
              anime={anime} 
              rank={index + 1} 
            />
          ))}
        </div>

        {/* Footer stats */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white/5 p-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-gradient-to-r from-yellow-500 to-amber-500" />
              <span className="text-sm text-gray-300">Top 3</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-gradient-to-r from-purple-600 to-purple-500" />
              <span className="text-sm text-gray-300">Top 10</span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="h-3 w-3 text-orange-500" />
              <span className="text-sm text-gray-300">Trending Now</span>
            </div>
          </div>
          
          <div className="text-sm text-gray-400">
            Showing {displayList.length} of {trendingList.length} trending anime
          </div>
        </div>
      </div>
    </div>
  );
}