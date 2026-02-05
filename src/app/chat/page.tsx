"use client";

import { MessageThreadFull } from "@/components/tambo/message-thread-full";
import { useMcpServers } from "@/components/tambo/mcp-config-modal";
import { components, tools } from "@/lib/tambo";
import { TamboProvider } from "@tambo-ai/react";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState, useEffect } from "react";

/**
 * Home page component that renders the Tambo chat interface.
 */
export default function Home() {
  const { data: session, status } = useSession();
  const mcpServers = useMcpServers();
  const [tamboError, setTamboError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if we have a valid API key
  const hasApiKey = process.env.NEXT_PUBLIC_TAMBO_API_KEY;

  useEffect(() => {
    // Set loading to false after a short delay to show the UI
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Clear error when session changes
  useEffect(() => {
    setTamboError(null);
  }, [session]);

  // Handle loading state
  if (status === "loading" || isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 via-purple-900/30 to-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full border-4 border-purple-500 border-t-transparent animate-spin" />
          <p className="text-gray-300">Loading chat interface...</p>
        </div>
      </div>
    );
  }

  // Handle missing API key
  if (!hasApiKey) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 via-purple-900/30 to-gray-900">
        <div className="text-center max-w-md p-8 bg-gray-900/80 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center">
            <span className="text-4xl">🔑</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Missing API Key</h2>
          <p className="text-gray-300 mb-6">
            Tambo API key is not configured. Please add it to your <code className="bg-gray-800 px-2 py-1 rounded">.env.local</code> file.
          </p>
          <div className="p-4 bg-gray-800/50 rounded-lg mb-6 text-left">
            <p className="text-sm text-gray-400 mb-2">Add this to your .env.local:</p>
            <code className="text-sm text-gray-300 block bg-gray-900 p-3 rounded">
              NEXT_PUBLIC_TAMBO_API_KEY=your-api-key-here
            </code>
          </div>
          <div className="space-y-3">
            <a
              href="https://tambo.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all"
            >
              Get Tambo API Key
            </a>
            <button
              onClick={() => signOut()}
              className="block w-full px-6 py-3 bg-gray-800 text-gray-300 rounded-lg font-medium hover:bg-gray-700 transition-all"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Handle unauthenticated state
  if (!session) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 via-purple-900/30 to-gray-900">
        <div className="text-center">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center animate-pulse">
            <span className="text-6xl">🤖</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Welcome to Anime Chat</h1>
          <p className="text-gray-300 mb-8 max-w-md">
            Sign in with Google to start chatting with the AI anime assistant
          </p>
          <button
            onClick={() => signIn("google")}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition-all hover:scale-105 shadow-lg hover:shadow-purple-500/30 flex items-center gap-3 mx-auto"
          >
            <span className="text-2xl">🔑</span>
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  // Handle Tambo errors
  const handleTamboError = (error: Error) => {
    console.error("Tambo error:", error);
    setTamboError(error.message || "Failed to connect to Tambo API");
  };

  // Show error state
  if (tamboError) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 via-purple-900/30 to-gray-900">
        <div className="text-center max-w-md p-8 bg-gray-900/80 backdrop-blur-sm border border-white/10 rounded-2xl shadow-2xl">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center">
            <span className="text-4xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Connection Error</h2>
          <p className="text-gray-300 mb-6">{tamboError}</p>
          <div className="space-y-3">
            <button
              onClick={() => setTamboError(null)}
              className="block w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all"
            >
              Try Again
            </button>
            <button
              onClick={() => signOut()}
              className="block w-full px-6 py-3 bg-gray-800 text-gray-300 rounded-lg font-medium hover:bg-gray-700 transition-all"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Success state - show chat
  return (
    <div className="h-screen bg-gradient-to-b from-gray-900 via-purple-900/30 to-gray-900">
      {/* Optional: Add a header with user info */}
      <div className="absolute top-4 right-4 z-10">
        <div className="flex items-center gap-3 bg-gray-900/80 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
            <span className="text-sm">👤</span>
          </div>
          <span className="text-white text-sm font-medium">{session.user?.name}</span>
          <button
            onClick={() => signOut()}
            className="text-gray-400 hover:text-white text-sm"
            title="Sign out"
          >
            Sign out
          </button>
        </div>
      </div>

      <TamboProvider
        userToken={session.accessToken}
        apiKey={process.env.NEXT_PUBLIC_TAMBO_API_KEY!}
        components={components}
        tools={tools}
        tamboUrl={process.env.NEXT_PUBLIC_TAMBO_URL}
        mcpServers={mcpServers}
      >
        <MessageThreadFull />
      </TamboProvider>
    </div>
  );
}