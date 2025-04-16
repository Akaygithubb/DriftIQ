import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100vh] px-4 text-center">
      <h1 className="text-6xl font-bold gradient-title mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
      <p className="text-gray-600 mb-8">
        Oops! The page you&apos;re looking for doesn&apos;t exist or has been
        moved.
      </p>
      <Link href="/">
        <Button>Return Home</Button>
      </Link>
    </div>
  );
}


//todo-->

// This NotFound component is designed to be displayed when a user navigates to a page that does not exist or has been moved within a Next.js application. It utilizes TailwindCSS for responsive styling and layout. The component centers its content both vertically and horizontally within the viewport, ensuring the error message is prominently displayed across devices. The main heading "404" is styled with a large, bold font and a gradient effect, immediately indicating the nature of the error. Below the heading, a secondary message informs users that the page they are looking for doesn’t exist or has been relocated. The accompanying text provides a friendly and clear explanation of the situation. At the bottom, a button is provided, allowing users to easily navigate back to the homepage by clicking "Return Home," which is wrapped in a Link component to ensure proper routing in Next.js. The clean, minimalist design ensures that the page is user-friendly, and by keeping the content centered and straightforward, users can quickly recover from the error and continue their browsing experience. Additionally, the layout is flexible enough to adapt to various screen sizes, ensuring a seamless experience on both desktop and mobile devices.