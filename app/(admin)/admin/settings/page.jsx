import React from 'react'
import SettingsForm from './_components/settings-form';

export const metadata = {
    title: "Settings | Vehiql Admin",
    description: "Manage dealership working hours and admin users",
  };

const SettingsPage = () => {
  return (
    <div className="p-6">
    <h1 className="text-2xl font-bold mb-6">Settings</h1>
     <SettingsForm/>
  </div>
  )
}

export default SettingsPage

//todo--->
// The SettingsPage component is a simple admin page designed to manage dealership working hours and admin users in a React-based admin dashboard. It utilizes metadata for the page title and description, improving SEO and accessibility. The core of the component is a heading (<h1>) that introduces the page, followed by the SettingsForm component where the admin can configure various settings. Tailwind CSS is used for styling, providing utility classes like p-6 for padding, text-2xl for font size, and mb-6 for margin spacing, ensuring a clean and responsive layout. The modular design is evident as the settings logic is separated into the SettingsForm component, promoting code reusability and maintainability. Overall, this page serves as part of a broader admin dashboard, helping admins manage essential platform settings efficiently.