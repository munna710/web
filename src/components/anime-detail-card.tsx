"use client";

import { Star, Tv, Calendar, Building2, Image as ImageIcon } from "lucide-react";
import { useState } from "react";

interface AnimeDetailCardProps {
  // Accept both formats
  title?: string | { romaji?: string; english?: string; native?: string };
  coverImage?: string | { large?: string; medium?: string; color?: string };
  description?: string;
  episodes?: number;
  status?: string;
  studio?: string;
  score?: number;
  genres?: string[];
}

export default function AnimeDetailCard({
  title,
  coverImage,
  description,
  episodes,
  status,
  studio,
  score,
  genres,
}: AnimeDetailCardProps) {
  const [imageError, setImageError] = useState(false);

  // Transform title (handle both string and object)
  const getTitle = () => {
    if (!title) return "Unknown Anime";
    if (typeof title === 'string') return title;
    // AniList format: return English or Romaji
    return title.english || title.romaji || "Unknown Anime";
  };

  // Transform coverImage (handle both string and object)
  const getImageUrl = () => {
    if (!coverImage) {
      return `https://via.placeholder.com/800x400/1e293b/ffffff?text=${encodeURIComponent(getTitle())}`;
    }
    
    if (typeof coverImage === 'string') {
      return coverImage;
    }
    
    // AniList format: { large: "...", medium: "...", color: "#e4865d" }
    return coverImage.large || coverImage.medium || 
      `https://via.placeholder.com/800x400/1e293b/ffffff?text=${encodeURIComponent(getTitle())}`;
  };

  // Transform score (82 → 8.2)
  const getScore = () => {
    if (!score) return undefined;
    // AniList returns 82 for 8.2/10
    return score > 10 ? score / 10 : score;
  };

  // Transform status (FINISHED → Finished)
  const getStatus = () => {
    if (!status) return undefined;
    return status.toLowerCase()
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Neon color palette for genres
  const neonColors = [
    { bg: "bg-cyan-500/20", text: "text-cyan-300", border: "border-cyan-500/40", glow: "shadow-[0_0_10px_#00ffff40]" },
    { bg: "bg-purple-500/20", text: "text-purple-300", border: "border-purple-500/40", glow: "shadow-[0_0_10px_#a855f740]" },
    { bg: "bg-pink-500/20", text: "text-pink-300", border: "border-pink-500/40", glow: "shadow-[0_0_10px_#ec489940]" },
    { bg: "bg-green-500/20", text: "text-green-300", border: "border-green-500/40", glow: "shadow-[0_0_10px_#10b98140]" },
    { bg: "bg-yellow-500/20", text: "text-yellow-300", border: "border-yellow-500/40", glow: "shadow-[0_0_10px_#eab30840]" },
    { bg: "bg-red-500/20", text: "text-red-300", border: "border-red-500/40", glow: "shadow-[0_0_10px_#ef444440]" },
    { bg: "bg-blue-500/20", text: "text-blue-300", border: "border-blue-500/40", glow: "shadow-[0_0_10px_#3b82f640]" },
    { bg: "bg-indigo-500/20", text: "text-indigo-300", border: "border-indigo-500/40", glow: "shadow-[0_0_10px_#6366f140]" },
  ];


  const imageUrl = getImageUrl();
  const displayTitle = getTitle();
  const displayScore = getScore();
  const displayStatus = getStatus();

  // console.log("🎌 AnimeDetailCard Debug:");
  // console.log("Raw title:", title);
  // console.log("Display title:", displayTitle);
  // console.log("Raw coverImage:", coverImage);
  // console.log("Image URL:", imageUrl);
  // console.log("Raw score:", score);
  // console.log("Display score:", displayScore);

  return (
    <div className="max-w-3xl relative group">
      {/* Main card (hover offset effect only) */}
      <div className="rounded-xl border-4 border-white-800 bg-[#201f31] relative z-10 overflow-hidden cursor-pointer transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-2.5">
      {/* IMAGE */}
      <div className="relative h-[40rem] bg-gradient-to-br from-gray-900 to-white overflow-hidden">
        {!imageError ? (
          <img
            src={imageUrl}
            alt={displayTitle}
            className="w-full h-full object-cover border-b-4 border-white-800 transition-transform duration-500 group-hover:scale-110"
            onError={() => {
              console.error("❌ Image failed to load:", imageUrl);
              setImageError(true);
            }}
            onLoad={() => console.log("✅ Image loaded:", imageUrl)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
            <ImageIcon className="w-16 h-16 mb-2" />
            <span className="text-lg font-medium">Image not available</span>
            <span className="text-sm">{displayTitle}</span>
          </div>
        )}
        
        {/* Score Badge */}
        {displayScore && (
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="font-bold text-black">{displayScore.toFixed(1)}</span>
          </div>
        )}
      </div>

      <div className="p-6 space-y-4">
        <h2 className="text-2xl font-bold text-white">{displayTitle}</h2>

        <p className="text-gray-300 leading-relaxed">{description}</p>

        <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
          {episodes && (
            <div className="flex items-center gap-2">
              <Tv className="w-4 h-4" />
              <span className="font-medium">Episodes:</span>
              <span>{episodes}</span>
            </div>
          )}

          {displayStatus && (
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">Status:</span>
              <span>{displayStatus}</span>
            </div>
          )}

          {studio && (
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              <span className="font-medium">Studio:</span>
              <span>{studio}</span>
            </div>
          )}

          {displayScore && (
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-medium">Score:</span>
              <span>{displayScore.toFixed(1)}/10</span>
            </div>
          )}
        </div>

        {genres && genres.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {genres.map((g, i) => {
              const c = neonColors[i % neonColors.length];
              return (
                <span
                  key={i}
                  className={`px-3 py-1 text-xs rounded-md border ${c.bg} ${c.text} ${c.border} ${c.glow}`}
                >
                  {g}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
    </div>
  );
}