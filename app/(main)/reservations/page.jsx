import { getUserTestDrives } from "@/actions/test-drive";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React from "react";
import ReservationsList from "./_components/reservations-list";
export const metadata = {
  title: "My Reservations | DriftIQ",
  description: "Manage your test drive reservations",
};

const ReservationsPage = async () => {
  // Check authentication on server
  const { userId } = await auth();
  if (!userId) {
    redirect("/sign-in?redirect=/reservations");
  }

  // Fetch reservations on the server
  const reservationsResult = await getUserTestDrives();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-6xl mb-6 gradient-title">Your Reservations</h1>
      <ReservationsList initialData={reservationsResult} />
    </div>
  );
};

export default ReservationsPage;


//todo--->

// The ReservationsPage component is responsible for displaying a user's test drive reservations. It first checks if the user is authenticated using auth() from Clerk, and if not, it redirects the user to the sign-in page, while preserving the redirection URL. Upon successful authentication, it fetches the user's test drive reservations using the getUserTestDrives function. The reservations data is then passed to the ReservationsList component to be displayed. The page is styled with a header and a container for presenting the reservation details, providing users with an easy way to manage their test drive bookings.
