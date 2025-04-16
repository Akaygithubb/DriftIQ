import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import { ArrowLeft, CarFront, Heart, Layout, User2 } from "lucide-react";
import { checkUser } from "@/lib/checkUser";

const Header = async ({ isAdminPage = false }) => {
    

  const user = await checkUser();


  const isAdmin = user?.role==="ADMIN";

  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b">
      <nav className="mx-auto px-4 py-4 flex items-center justify-between">
        <Link href={isAdminPage ? "/admin" : "/"} className="flex">
          <Image
            src={"/logo.png"}
            alt="driftiq"
            width={200}
            height={60}
            className="h-12 w-auto object-contain"
          />
          {isAdminPage && (
            <span className="text-xs font-extralight">admin</span>
          )}
        </Link>

        <div className="flex items-center space-x-4">
          {isAdminPage ? (
            <Link href="/">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowLeft size={18} />
                <span>Back to App</span>
              </Button>
            </Link>
          ) : (
            <SignedIn>
              <Link href="/saved-cars">
                <Button>
                  <Heart size={18} />
                  <span className="hidden md:inline">Saved Cars</span>
                </Button>
              </Link>

              {!isAdmin ? (
                <Link href="/reservations">
                  <Button variant="outline">
                    <CarFront size={18} />
                    <span className="hidden md:inline">My Reservations</span>
                  </Button>
                </Link>
              ) : (
                <Link href="/admin">
                  <Button variant="outline">
                    <Layout size={18} />
                    <span className="hidden md:inline">Admin Portal</span>
                  </Button>
                </Link>
              )}
            </SignedIn>
          )}

          <SignedOut>
            <SignInButton forceRedirectUrl="/">
              <Button variant="outline">Login</Button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
};

export default Header;

//todo-->

// The Header component is a dynamic and responsive navigation bar designed for a web application that uses Clerk for user authentication and role-based access control. It provides different navigation options depending on whether the user is signed in, signed out, or an admin. The header starts by displaying a logo (linked to either the homepage or the admin page) with conditional text indicating whether the user is on the admin page. If the user is signed in, the header shows navigation buttons for accessing "Saved Cars" and "My Reservations" for regular users or "Admin Portal" for users with an admin role. The role is determined asynchronously using the checkUser function to check the user's role, and if the user is an admin, the header includes a "Back to App" button that redirects them back to the app from the admin page. For users who are not signed in, a "Login" button is displayed, prompting the user to authenticate through Clerk’s SignInButton. Additionally, the signed-in user is provided with a user avatar button (UserButton) for quick access to their account settings. The component is responsive, with certain elements, such as buttons and text, adjusting their visibility depending on the screen size (e.g., showing full text for desktop view). Icons from the lucide-react library are used to enhance the UI, and the component is fixed at the top with a transparent background and a subtle blur effect to give the interface a modern, sleek look. The use of SignedIn and SignedOut components from Clerk ensures that the interface adjusts dynamically based on the user's authentication status, allowing a seamless and personalized navigation experience.