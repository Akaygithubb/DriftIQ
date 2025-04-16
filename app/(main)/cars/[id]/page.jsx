import { getCarById } from '@/actions/car-listing';
import { notFound } from 'next/navigation';

import React from 'react'
import CarDetails from './_components/car-details';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const result = await getCarById(id);

  if (!result.success) {
    return {
      title: "Car Not Found | Vehiql",
      description: "The requested car could not be found",
    };
  }

  const car=result.data;

  return {
    title: `${car.year} ${car.make} ${car.model} | DriftIQ`,
    description: car.description.substring(0, 160),
    openGraph: {
      images: car.images?.[0] ? [car.images[0]] : [],
    },
  };

}

const CarPage = async ({params}) => {
    const { id } = await params;
    const result=await getCarById(id);

      // If car not found, show 404
  if (!result.success) {
    notFound();
  }
  return (
    <div className="container mx-auto px-4 py-12">
        <CarDetails car={result.data} testDriveInfo={result.data.testDriveInfo} />
    </div>
  )
}

export default CarPage

//todo-->

// The CarPage component is responsible for rendering detailed information about a specific car based on its id. It first uses the generateMetadata function to fetch car details and dynamically generate metadata, such as the car's title, description, and images for SEO and Open Graph purposes. If the car is not found, a custom error page is triggered with the notFound function from Next.js.

// The component fetches the car's details by calling getCarById(id) and checks if the request was successful. If the car data is retrieved, the details are passed to the CarDetails component, which displays the car's full information, including test drive details. The page layout includes a container for the content with appropriate padding and margins for a clean, responsive design.

// In case the car is not found (e.g., the ID is invalid), the notFound function from Next.js redirects the user to a 404 page, ensuring a better user experience. This setup also helps with SEO by providing specific metadata for each car page.