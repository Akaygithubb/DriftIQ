import React from 'react'
import CarsList from './_components/car-list';
export const metadata = {
    title: "Cars | DriftIQ Admin",
    description: "Manage cars in your marketplace",
  };

const CarsPage = () => {
  return (
   <div className='p-6'>
    <h1 className="text-2xl font-bold mb-6">Cars Management</h1>
    <CarsList/>
   </div>
  )
}

export default CarsPage


//todo--->

// our code looks good and structured well for rendering the Cars page with the CarsList component. Here’s a brief breakdown:

// Metadata: You're providing a title and description for the page, which is great for SEO and accessibility.

// CarsPage component: It renders a heading and includes the CarsList component that will presumably display the list of cars for management.