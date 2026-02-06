/**
 * @file tambo.ts
 * @description Central configuration file for Tambo components and tools
 *
 * This file serves as the central place to register your Tambo components and tools.
 * It exports arrays that will be used by the TamboProvider.
 *
 * Read more about Tambo at https://tambo.co/docs
 */

import { Graph, graphSchema } from "@/components/tambo/graph";
import { DataCard, dataCardSchema } from "@/components/ui/card-data";
import {
  getCountryPopulations,
  getGlobalPopulationTrend,
} from "@/services/population-stats";
import type { TamboComponent } from "@tambo-ai/react";
import { TamboTool } from "@tambo-ai/react";
import { z } from "zod";
import AnimeDetailCard from "@/components/anime-detail-card";
import AnimeRecommendationCard from "@/components/recommendation-cards";
import AnimeRecommendationGrid from "@/components/recommendation-cards";
import TrendingAnimeGrid from "@/components/trending-card";

/**
 * tools
 *
 * This array contains all the Tambo tools that are registered for use within the application.
 * Each tool is defined with its name, description, and expected props. The tools
 * can be controlled by AI to dynamically fetch data based on user interactions.
 */

export const tools: TamboTool[] = [
  {
    name: "countryPopulation",
    description:
      "A tool to get population statistics by country with advanced filtering options",
    tool: getCountryPopulations,
    inputSchema: z.object({
      continent: z.string().optional(),
      sortBy: z.enum(["population", "growthRate"]).optional(),
      limit: z.number().optional(),
      order: z.enum(["asc", "desc"]).optional(),
    }),
    outputSchema: z.array(
      z.object({
        countryCode: z.string(),
        countryName: z.string(),
        continent: z.enum([
          "Asia",
          "Africa",
          "Europe",
          "North America",
          "South America",
          "Oceania",
        ]),
        population: z.number(),
        year: z.number(),
        growthRate: z.number(),
      }),
    ),
  },
  {
    name: "globalPopulation",
    description:
      "A tool to get global population trends with optional year range filtering",
    tool: getGlobalPopulationTrend,
    inputSchema: z.object({
      startYear: z.number().optional(),
      endYear: z.number().optional(),
    }),
    outputSchema: z.array(
      z.object({
        year: z.number(),
        population: z.number(),
        growthRate: z.number(),
      }),
    ),
  },
  // Add more tools here
];

/**
 * components
 *
 * This array contains all the Tambo components that are registered for use within the application.
 * Each component is defined with its name, description, and expected props. The components
 * can be controlled by AI to dynamically render UI elements based on user interactions.
 */
export const components: TamboComponent[] = [
  {
    name: "Graph",
    description:
      "A component that renders various types of charts (bar, line, pie) using Recharts. Supports customizable data visualization with labels, datasets, and styling options.",
    component: Graph,
    propsSchema: graphSchema,
  },
  {
    name: "DataCard",
    description:
      "A component that displays options as clickable cards with links and summaries with the ability to select multiple items.",
    component: DataCard,
    propsSchema: dataCardSchema,
  },
  {
  name: "AnimeDetailCard",
  description: "Detailed anime information card",
  component: AnimeDetailCard,
  propsSchema: z.object({
    // Accept both string and AniList title object
    title: z.union([
      z.string(),
      z.object({
        romaji: z.string().optional(),
        english: z.string().optional(),
        native: z.string().optional()
      })
    ]).describe("Anime title (string or AniList object)"),
    
    // Accept both string and AniList coverImage object
    coverImage: z.union([
      z.string(),
      z.object({
        large: z.string().optional(),
        medium: z.string().optional(),
        color: z.string().optional()
      })
    ]).describe("Cover image URL or AniList object"),
    
    description: z.string(),
    episodes: z.number().optional(),
    status: z.string().optional(),
    studio: z.string().optional(),
    score: z.number().optional(),
    genres: z.array(z.string()).optional(),
  }),
},
{
  name: "AnimeRecommendationCard",
  description: "Displays recommended or similar anime when the user asks for suggestions or what to watch next or mood-based anime recommendations when the user describes their feelings or asks for anime for a specific mood",
  component: AnimeRecommendationGrid,
  propsSchema: z.object({
    // Accept the raw AniList response structure
    recommendations: z.array(z.object({
      rating: z.number().optional(),
      mediaRecommendation: z.object({
        title: z.union([
          z.string(),
          z.object({
            romaji: z.string().optional(),
            english: z.string().optional(),
            native: z.string().optional()
          })
        ]).optional(),
        coverImage: z.union([
          z.string(),
          z.object({
            large: z.string().optional(),
            medium: z.string().optional(),
            color: z.string().optional()
          })
        ]).optional(),
        episodes: z.number().optional(),
        averageScore: z.number().optional(),
        genres: z.array(z.string()).optional(),
      }).optional()
    })).optional(),
    
    // Alternative: accept already extracted anime list
    animeList: z.array(z.object({
      title: z.union([
        z.string(),
        z.object({
          romaji: z.string().optional(),
          english: z.string().optional(),
          native: z.string().optional()
        })
      ]).optional(),
      coverImage: z.union([
        z.string(),
        z.object({
          large: z.string().optional(),
          medium: z.string().optional(),
          color: z.string().optional()
        })
      ]).optional(),
      episodes: z.number().optional(),
      score: z.number().optional(),
      averageScore: z.number().optional(),
      genres: z.array(z.string()).optional(),
    })).optional(),
  }),
},
{
  name: "TrendingAnimeGrid",
  description: "A component Trending anime grid with rank badges and visual effects",
  component: TrendingAnimeGrid,
  propsSchema: z.object({
    trendingList: z.array(z.object({
      id: z.union([z.string(), z.number()]).optional(),
      rank: z.number().optional(),
      title: z.union([
        z.string(),
        z.object({
          romaji: z.string().optional(),
          english: z.string().optional(),
          native: z.string().optional()
        })
      ]).optional(),
      coverImage: z.union([
        z.string(),
        z.object({
          large: z.string().optional(),
          medium: z.string().optional(),
          color: z.string().optional()
        })
      ]).optional(),
      bannerImage: z.string().optional(),
      episodes: z.number().optional(),
      score: z.number().optional(),
      averageScore: z.number().optional(),
      popularity: z.number().optional(),
      trendingRank: z.number().optional(),
      genres: z.array(z.string()).optional(),
      status: z.string().optional(),
      season: z.string().optional(),
      seasonYear: z.number().optional(),
      format: z.string().optional(),
      description: z.string().optional(),
    })).optional(),
    title: z.string().optional(),
    subtitle: z.string().optional(),
    maxItems: z.number().optional(),
  }),
},
  // Add more components here
];
