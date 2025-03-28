"use client";

export function isLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem("authToken");
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("authToken");
}

export async function login(phone_number: string, password: string): Promise<boolean> {
  try {
    const response = await fetch("https://offer.app20.in/api/login/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ phone_number, password }),
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    localStorage.setItem("authToken", data.access);
    return true;
  } catch (error) {
    console.error("Login error:", error);
    return false;
  }
}

export function logout(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem("authToken");
}