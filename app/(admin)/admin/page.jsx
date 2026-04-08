import { getDashboardData } from '@/actions/admin';
import React from 'react'
import { Dashboard } from './_components/dashboard';

export const dynamic = "force-dynamic";


export const metadata = {
  title: "Dashboard | DriftIQ Admin",
  description: "Admin dashboard for Vehiql car marketplace",
};

const AdminPage = async () => {

  const dashboardData = await getDashboardData();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <Dashboard initialData={dashboardData}/>
    </div>
  )
}

export default AdminPage

//todo--->





// The AdminPage component is an asynchronous server component in a Next.js app that renders the admin dashboard for the DriftIQ Admin panel, which is tailored for the Vehiql car marketplace platform. It begins by importing the getDashboardData function from the @/actions/admin module, which likely fetches aggregated or real-time administrative data such as user metrics, listings, transactions, or performance stats from the backend or a database. The Dashboard component, imported from the _components directory, is then rendered with this fetched data passed as the initialData prop, enabling the dashboard to load immediately with all necessary info.

// The page includes metadata for SEO and browser tab titles, setting the page title to "Dashboard | DriftIQ Admin" and describing it as the control panel for Vehiql. The dashboard is wrapped in a <div> with padding (p-6), and the top of the page features a heading styled with Tailwind classes (text-2xl font-bold mb-6). This clear separation of layout, logic, and data fetching makes the page easy to maintain and scale, following modern best practices in Next.js for server-side rendering and modular component architecture.
