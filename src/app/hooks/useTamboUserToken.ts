"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";

export function useTamboUserToken() {
  const { data: session } = useSession();
  const [userToken, setUserToken] = useState<string | null>(null);

  useEffect(() => {
    if (session?.userId) {
      // Use just the userId for Tambo (most reliable)
      // This ensures each user gets their own session
      const uniqueToken = `user_${session.userId}`;
      console.log("Generated Tambo token for user:", session.user?.email);
      setUserToken(uniqueToken);
      
      // Store for debugging
      localStorage.setItem('tambo_user_id', session.userId);
    } else {
      setUserToken(null);
      localStorage.removeItem('tambo_user_id');
    }
  }, [session]);

  return userToken;
}

export function clearTamboStorage() {
  localStorage.removeItem('tambo_user_id');
  // Clear any chat-related storage
  const keys = Object.keys(localStorage);
  keys.forEach(key => {
    if (key.includes('chat') || key.includes('tambo')) {
      localStorage.removeItem(key);
    }
  });
}