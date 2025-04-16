import React from 'react'
import AddCarForm from '../_components/add-car-form';

export const metadata = {
    title: "Add New Car | DriftIQ Admin",
    description: "Add a new car to the marketplace",
  };

const AddCarPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Add New Car</h1>
      <AddCarForm />
    </div>
  )
}

export default AddCarPage


//todo--->


// The AddCarPage component is designed to provide a user interface for adding a new car to the marketplace. It includes a page title and description for SEO, and it renders the AddCarForm component, which will likely handle the form submission for adding a new car. This page is styled with padding and a margin for the header, making it clear and organized.