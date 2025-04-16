import { getSavedCars } from "@/actions/car-listing";
import { SavedCarsList } from "./_components/saved-cars-list";

import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";

export const metadata = {
  title: "Saved Cars | DriftIQ",
  description: "View your saved cars and favorites",
};

export default async function SavedCarsPage() {
  // Check authentication on server


  const user = await currentUser();
if (!user) {
  redirect("/sign-in?redirect=/saved-cars");


}

  // Fetch saved cars on the server
  const savedCarsResult = await getSavedCars();


  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-6xl mb-6 gradient-title">Your Saved Cars</h1>
      <SavedCarsList initialData={savedCarsResult} />
    </div>
  );
}

//todo-->
// This code defines a "Saved Cars" page for a car listing platform, where authenticated users can view their saved cars. It first checks if the user is logged in using the currentUser() function; if not, it redirects them to the sign-in page. Then, it fetches the user's saved cars via the getSavedCars() function and displays the results using the SavedCarsList component. The page is styled with Tailwind CSS, featuring a large title and a clean layout. The component ensures a seamless user experience by allowing only authenticated users to access their saved cars and redirects unauthenticated users to the login page.