
// "use client";

// import "./globals.css";
// import { Inter } from "next/font/google";
// import { usePathname, useRouter } from "next/navigation";
// import { useEffect } from "react"; // Import useEffect
// import { Button } from "@/components/ui/button";
// import { logout } from "@/lib/auth";

// const inter = Inter({ subsets: ["latin"] });

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const pathname = usePathname();
//   const router = useRouter();

//   useEffect(() => {
//     // Redirect to /dashboard if user visits /
//     if (pathname === "/") {
//       router.replace("/dashboard");
//     }
//   }, [pathname, router]);

//   const handleLogout = () => {
//     logout();
//     router.push("/login");
//   };

//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         {pathname !== "/login" && (
//           <header className="p-4 bg-gray-100">
//             <Button onClick={handleLogout}>Logout</Button>
//           </header>
//         )}
//         {children}
//       </body>
//     </html>
//   );
// }


// "use client";

// import "./globals.css";
// import { Inter } from "next/font/google";
// import { usePathname, useRouter } from "next/navigation";
// import { useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { logout, isLoggedIn } from "@/lib/auth";

// const inter = Inter({ subsets: ["latin"] });

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const pathname = usePathname();
//   const router = useRouter();

//   useEffect(() => {
//     // Redirect to /dashboard if user visits /
//     if (pathname === "/") {
//       router.replace("/dashboard");
//     }
//   }, [pathname, router]);

//   const handleLogout = () => {
//     logout();
//     router.push("/login");
//   };

//   // Only show logout button if not on login page and if logged in
//   const showHeader = pathname !== "/login" && isLoggedIn();

//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         {showHeader && (
//           <header className="p-4 bg-gray-100">
//             <Button onClick={handleLogout}>Logout</Button>
//           </header>
//         )}
//         {children}
//       </body>
//     </html>
//   );
// }

"use client";

import "./globals.css";
import { Inter } from "next/font/google";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { logout, isLoggedIn } from "@/lib/auth";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Check authentication first
    const isUserLoggedIn = isLoggedIn();

    // Redirect to login if not authenticated and trying to access protected route
    if (!isUserLoggedIn && pathname.startsWith('/dashboard')) {
      router.replace("/login");
      return;
    }

    // Redirect to /dashboard if authenticated user visits / or /login
    if (isUserLoggedIn && (pathname === "/" || pathname === "/login")) {
      router.replace("/dashboard");
      return;
    }

    // Redirect to login if unauthenticated user visits /
    if (!isUserLoggedIn && pathname === "/") {
      router.replace("/login");
      return;
    }
  }, [pathname, router]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  // Only show logout button if not on login page and if logged in
  const showHeader = pathname !== "/login" && isLoggedIn();

  return (
    <html lang="en">
      <body className={inter.className}>
        {showHeader && (
          <header className="p-4 bg-gray-100 absolute top-3 right-5">
            <Button onClick={handleLogout}>Logout</Button>
          </header>
        )}
        {children}
      </body>
    </html>
  );
}
