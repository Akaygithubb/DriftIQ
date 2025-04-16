import {  Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";

const inter=Inter({subsets:['latin']})

export const metadata = {
  title: "DriftIQ",
  description: "Find your dream car",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className}`}
      >
    <ClerkProvider>

        <Header/>
        <main className="min-h-screen">
        {children}
        </main>

        <Toaster richColors/>

        <footer className="bg-blue-50 gap-y-12">
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>
              Made with 🩷love by Akay
            </p>
          </div>
        </footer>
        </ClerkProvider>


      </body>
    </html>
  );
}


//todo-->
// This RootLayout component is the main structure for your Next.js application, wrapping the entire page content in a consistent layout, and ensuring that common elements like the header, footer, and authentication functionality are available across all pages.

// Breakdown:
// Font Import: The Inter font from Google Fonts is imported and applied to the entire app using the className from the font hook. This ensures that the specified font is used globally, giving the application a consistent typography style.

// Metadata: The metadata object is set, defining the title and description for the app, which will be used for SEO purposes and when sharing links to your app.

// Clerk Provider: The ClerkProvider is a wrapper for handling user authentication through Clerk, an identity management service. This ensures that authentication-related functionality, like sign-ups, sign-ins, and user sessions, is available throughout the application.

// Header Component: The Header component is placed at the top of the layout. This might contain navigation links, branding, and possibly other UI elements relevant to all pages.

// Main Content Area: The {children} prop renders the content of individual pages, allowing this layout to be reused across the application. The main element has a min-h-screen class, which ensures that the body takes up at least the full height of the viewport, even if the content is small.

// Toaster: The Toaster component from the sonner library is included, which will display notifications or alerts throughout the application. The richColors prop ensures that the notifications have a colorful and visually distinct design.

// Footer: The footer includes a simple, centered message that credits the creator of the application. It has a bg-blue-50 background and uses Tailwind CSS classes for styling.

// This layout structure ensures consistency in the user experience, making the app feel cohesive and polished while also enabling features like authentication and notifications. Each page gets the same header and footer, and the specific content changes depending on the page being rendered.