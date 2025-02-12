"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export interface AuthContextType {
  user: string | null; 
  loading: boolean;
}

export function useAuth(): AuthContextType {
  const [user, setUser] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      setLoading(false);
      router.push("/login");
      return;
    }

    async function verifyToken() {
      try {
        const response = await fetch("https://offer.app20.in/api/verify-token/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ token }),
        });

        if (!response.ok) throw new Error("Invalid token");

        const data = await response.json();
        setUser(data.user); 
      } catch {
        localStorage.removeItem("authToken");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    }

    verifyToken();
  }, [router]);

  return { user, loading };
}

export function login(username: string, password: string) {
  if (username === "admin" && password === "password") {
    localStorage.setItem("authToken", "mock-jwt-token");
    return true;
  }
  return false;
}

export function logout() {
  localStorage.removeItem("authToken");
}
