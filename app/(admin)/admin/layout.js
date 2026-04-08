import { getAdmin } from '@/actions/admin'
import Header from '@/components/header';

import { notFound } from 'next/navigation';
import React from 'react'
import Sidebar from './_components/sidebar';

export const dynamic = "force-dynamic";

const AdminLayout = async({children}) => {

    const admin=await getAdmin();

    if(!admin.authorized){
        return notFound();
    }
  return (
    <div className='h-full'>
        <Header isAdminPage={true}/>
        <div className="flex h-full w-56 flex-col top-20 fixed inset-y-0 z-50">
          <Sidebar/>
        </div>
        <main className="md:pl-56 pt-[80px] h-full">{children}</main>
    </div>
  )
}

export default AdminLayout


//todo-->

// The AdminLayout component is an asynchronous server component in a Next.js application that provides a protected and structured layout for admin pages. It starts by calling the getAdmin() function, which likely checks whether the currently logged-in user has administrative privileges. If the returned admin.authorized flag is false, it immediately invokes Next.js’s notFound() function, redirecting unauthorized users to a 404 page to protect restricted admin routes from being accessed by non-admin users.

// Upon successful authorization, the layout renders the full admin page structure. It includes a Header component at the top, with the isAdminPage prop set to true, allowing the header to possibly adjust its style or functionality for admin-specific context. On the left side of the screen, a vertically fixed Sidebar is rendered using a combination of Tailwind CSS classes to keep it positioned (fixed, inset-y-0) and dimensioned (w-56, top-20) appropriately, ensuring persistent navigation throughout the admin experience.

// The main content area (<main>) is padded to account for the fixed sidebar (md:pl-56) and header (pt-[80px]), maintaining visual alignment and usability. The layout is responsive and built with a clean separation of concerns, enabling all admin pages nested inside it (via {children}) to inherit a consistent structure, restricted access, and cohesive UI—all while leveraging Next.js’s built-in server-side capabilities for optimal performance and security.
