import { getCarById } from "@/actions/car-listing";
import { notFound } from "next/navigation";
import React from "react";
import TestDriveForm from "./_components/test-drive-form";

export async function generateMetadata() {
  return {
    title: `Book Test Drive | DriftIQ`,
    description: `Schedule a test drive in few seconds`,
  };
}

const TestDrivePage = async ({ params }) => {
  // Fetch car details
  const { id } = params;
  const result = await getCarById(id);

  // If car not found, show 404
  if (!result.success) {
    notFound();
  }
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-6xl mb-6 gradient-title">Book a Test Drive</h1>
      <TestDriveForm
        car={result.data}
        testDriveInfo={result.data.testDriveInfo}
      />
    </div>
  );
};

export default TestDrivePage;


//todo-->
// The TestDrivePage component fetches car details using the getCarById function based on the id parameter. If the car isn't found, it triggers a 404 error. If the car exists, it renders a page with a title and a TestDriveForm component, passing the car details and test drive information as props. This page allows users to schedule a test drive for a specific car. The generateMetadata function dynamically sets the page's title and description for SEO purposes.