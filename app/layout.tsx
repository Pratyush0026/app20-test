"use client";

import "./globals.css";
import { Inter } from "next/font/google";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react"; // Import useEffect
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/auth";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Redirect to /dashboard if user visits /
    if (pathname === "/") {
      router.replace("/dashboard");
    }
  }, [pathname, router]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <html lang="en">
      <body className={inter.className}>
        {pathname !== "/login" && (
          <header className="p-4 bg-gray-100">
            <Button onClick={handleLogout}>Logout</Button>
          </header>
        )}
        {children}
      </body>
    </html>
  );
}
