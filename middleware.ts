// import { NextResponse } from 'next/server';
// import type { NextRequest } from 'next/server';

// export function middleware(request: NextRequest) {
//   // Get the pathname from the URL
//   const { pathname } = request.nextUrl;
  
//   // Get the authentication token from cookies or headers
//   const token = request.cookies.get('authToken')?.value || 
//                 request.headers.get('Authorization')?.split('Bearer ')[1] || 
//                 null;
  
//   // Check if the path is protected (anything under /dashboard)
//   const isProtectedRoute = pathname.startsWith('/dashboard');
//   // Check if the path is the login page
//   const isLoginPage = pathname === '/login';

//   // If trying to access protected route without token, redirect to login
//   if (isProtectedRoute && !token) {
//     return NextResponse.redirect(new URL('/login', request.url));
//   }

//   // If trying to access login page with token, redirect to dashboard
//   if (isLoginPage && token) {
//     return NextResponse.redirect(new URL('/dashboard', request.url));
//   }

//   // Continue with the request
//   return NextResponse.next();
// }

// // Configure middleware to run on specific paths
// export const config = {
//   matcher: [
//     // Apply to all routes under /dashboard
//     '/dashboard/:path*',
//     // Apply to login page
//     '/login',
//     // Apply to home page
//     '/'
//   ],
// };

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Log for debugging
  console.log('Middleware running on path:', request.nextUrl.pathname);
  
  // Get the pathname
  const { pathname } = request.nextUrl;
  
  // Check for token
  const token = request.cookies.get('authToken')?.value;
  console.log('Token found:', !!token);
  
  // Force redirect to login for dashboard paths
  if (pathname.startsWith('/dashboard')) {
    console.log('Protected route accessed, redirecting to login');
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // For all other routes, proceed normally
  return NextResponse.next();
}

// Configure which paths middleware runs on - keep it simple for now
export const config = {
  matcher: [
    // Apply to all routes
    '/:path*',
  ],
};