"use client";

import { ApiKeyCheck } from "@/components/ApiKeyCheck";
import { useState, useEffect } from "react";

// Cloudinary image URLs (using the ones you provided)
const CLOUDINARY_IMAGES = {
  // First image (normal state)
  defaultChat: "https://res-console.cloudinary.com/dmewqhzxz/thumbnails/v1/image/upload/v1770226718/dmVjdGVlenlfdmVjdG9yLW1hbmdhLWFuaW1lLXBpcmF0ZS1qYXBhbi1jaGFyYWN0ZXItY3V0ZS1jYXJ0b29uXzI0MTA0OTQ4X3gzMmg4YQ==/drilldown",
  // Second image (hover state)
  hoverChat: "https://res-console.cloudinary.com/dmewqhzxz/thumbnails/v1/image/upload/v1770226718/dmVjdGVlenlfdmVjdG9yLW1hbmdhLWFuaW1lLXBpcmF0ZS1qYXBhbi1jaGFyYWN0ZXItY3V0ZS1jYXJ0b29uXzI0MTA0OTYxX2pjZzB6Yg==/drilldown",
  // Anime background banner (similar to your GIF)
  banner: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExaDlwajB0dXluNnlkaHhxMzVibTlpM3o5enRxYm15eHI3cW00cXA4byZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/fTn01fiFdTd5pL60ln/giphy.gif",
};

const KeyFilesSection = () => (
  <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-2xl shadow-purple-900/20">
    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
      <span className="text-3xl">⚙️</span> How Animeverse Works
    </h2>
    <ul className="space-y-4 text-gray-200">
      {[
        { icon: "🎬", text: "Browse thousands of anime with detailed information" },
        { icon: "🔍", text: "Search by genre, popularity, or season" },
        { icon: "💬", text: "Get personalized recommendations from AI" },
        { icon: "⭐", text: "Track your watched anime and rate them" },
        { icon: "🎮", text: "Discover new anime based on your preferences" },
        { icon: "📱", text: "Beautiful, responsive design for all devices" },
      ].map((item, index) => (
        <li key={index} className="flex items-start gap-3 animate-fadeIn" style={{ animationDelay: `${index * 100}ms` }}>
          <span className="text-xl mt-1">{item.icon}</span>
          <span className="text-lg">{item.text}</span>
        </li>
      ))}
    </ul>
  </div>
);

// Floating Chat Button Component
const FloatingChatButton = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show button after a short delay
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute -inset-4" />
        
        {/* Chat button */}
        <a
          href="/chat"
          className="relative block w-30 h-50 overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <img
            src={isHovered ? CLOUDINARY_IMAGES.hoverChat : CLOUDINARY_IMAGES.defaultChat}
            alt="Chat with Anime AI"
            className="w-full h-full object-cover"
          />
          
          {/* Pulse animation */}
          <div className="absolute inset-0 border-4 border-transparent rounded-full animate-ping-slow" />
          
          {/* Tooltip */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-purple-500/30 shadow-xl">
            Chat with Anime AI
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-900/90 rotate-45" />
          </div>
        </a>
      </div>
    </div>
  );
};

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden font-[family-name:var(--font-geist-sans)]">
      {/* Anime Background Banner */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-80"
          style={{
            backgroundImage: `url(${CLOUDINARY_IMAGES.banner})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            filter: 'brightness(0.4) saturate(1.5)',
          }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-purple-900/30 to-gray-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 via-transparent to-gray-900/50" />
        
        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-purple-500/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${10 + Math.random() * 20}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10">
        {/* Animeverse Brand Header */}
        <header className="sticky top-0 z-40 backdrop-blur-xl bg-gray-900/80 border-b border-white/10">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  {/* Animeverse Logo */}
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full animate-pulse-slow" />
                      <div className="absolute inset-2 bg-gray-900 rounded-full flex items-center justify-center">
                        <span className="text-2xl">🎬</span>
                      </div>
                    </div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                      Animeverse
                    </h1>
                  </div>
                </div>
              </div>

              <nav className="hidden md:flex items-center gap-6">
                {['Home', 'Browse', 'Trending', 'Collections', 'Community'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors font-medium hover:scale-105 transform"
                  >
                    {item}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-4">
                <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-medium hover:from-purple-700 hover:to-pink-700 transition-all hover:scale-105 shadow-lg hover:shadow-purple-500/30">
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-12">
          {/* Hero Section */}
          <div className="text-center mb-16 relative">
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                Welcome to Animeverse
              </span>
            </h1>
            
            <p className="text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Your ultimate anime discovery platform powered by AI. 
              Find, track, and discuss anime with our intelligent assistant.
            </p>

            {/* Stats */}
            <div className="flex justify-center gap-8 mb-12 flex-wrap">
              {[
                { number: "10K+", label: "Anime Titles" },
                { number: "1M+", label: "Community" },
                { number: "24/7", label: "AI Assistant" },
                { number: "99%", label: "Satisfaction" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Chat Access Card */}
            <div className="bg-gradient-to-br from-gray-900/80 to-purple-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl shadow-purple-900/30 hover:shadow-purple-500/40 transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                  <span className="text-3xl">🤖</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">AI Anime Assistant</h2>
                  <p className="text-gray-400">Get personalized recommendations</p>
                </div>
              </div>
              
              <ApiKeyCheck>
                <div className="space-y-4">
                  <a
                    href="/chat"
                    className="block w-full px-8 py-4 text-center bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition-all hover:scale-105 shadow-lg hover:shadow-purple-500/50"
                  >
                    🎮 Launch Anime Chat
                  </a>
                  <p className="text-gray-400 text-center text-sm">
                    Powered by advanced AI • Real-time recommendations • 24/7 availability
                  </p>
                </div>
              </ApiKeyCheck>
            </div>

            {/* Features Card */}
            <div className="bg-gradient-to-br from-gray-900/80 to-pink-900/30 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl shadow-pink-900/30">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-4xl">✨</span> Example prompts
              </h2>
              
              <div className="space-y-4">
                {[
                  { icon: "🎯", title: "Mood-Based Recommendations", desc: "I'm feeling [sad/happy/stressed/nostalgic]. Recommend anime that matches my mood."},
                  { icon: "🎯", title: "Trending & Popular", desc: "What anime are trending right now in [Japan/Worldwide/My Country]?" },
                  { icon: "🎯", title: "Watch Order Guides", desc: "Give me the chronological watch order for [anime series]." },
                  { icon: "🎯", title: "Binge Time Calculator", desc: "If I watch 3 hours daily, how long to finish [anime]?" },
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="text-2xl">{feature.icon}</div>
                    <div>
                      <h3 className="font-bold text-white">{feature.title}</h3>
                      <p className="text-gray-400 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* How it Works Section */}
          {/* <div className="mt-16">
            <KeyFilesSection />
          </div> */}

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-white/10 text-center text-gray-400">
            <p className="mb-4">© 2026 Animeverse. All anime data sourced from AniList API.</p>
            <div className="flex justify-center gap-6">
              {['Privacy', 'Terms', 'Contact', 'GitHub', 'Discord'].map((item) => (
                <a key={item} href="#" className="hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </footer>
        </main>
      </div>

      {/* Floating Chat Button */}
      <FloatingChatButton />

      {/* Add custom animations to global CSS */}
      <style jsx global>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes ping-slow {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 0; transform: scale(1.5); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}