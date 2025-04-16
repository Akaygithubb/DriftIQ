"use client"

import { cn } from '@/lib/utils';
import { Calendar, Car, Cog, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'

const Sidebar = () => {
    const routes = [
        {
            label: "Dashboard",
            icon: LayoutDashboard,
            href: "/admin",
        },
        {
            label: "Cars",
            icon: Car,
            href: "/admin/cars",
        },
        {
            label: "Test Drives",
            icon: Calendar,
            href: "/admin/test-drives",
        },
        {
            label: "Settings",
            icon: Cog,
            href: "/admin/settings",
        },
    ];


    const pathname = usePathname();


    return (
        <>
            <div className='hidden md:flex flex-col overflow-y-auto bg-white shadow-sm border-r'>
                {routes.map((route) => {
                    return <Link key={route.href} href={route.href} className={cn(
                        "flex items-center gap-x-2 text-slate-500 text-sm font-medium pl-6 transition-all hover:text-slate-600 hover:bg-slate-100/50",
                        pathname === route.href
                            ? "text-blue-700 bg-blue-100/50 hover:bg-blue-100 hover:text-blue-700"
                            : "",
                        "h-12"
                    )}>
                        <route.icon className="h-5 w-5" />
                        {route.label}
                    </Link>
                })}
            </div>

            <div  className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t flex justify-around items-center h-16">
            {routes.map((route) => {
                    return <Link key={route.href} href={route.href} className={cn(
                        "flex flex-col items-center justify-center text-slate-500 text-xs font-medium transition-all",
                        pathname === route.href ? "text-blue-700" : "",
                        "py-1 flex-1"
                    )}>
                        <route.icon className="h-5 w-5" />
                        {route.label}
                    </Link>
                })}
            </div>
        </>
    )
}

export default Sidebar


//todo--->

// The provided code defines a responsive Sidebar component in React for a Next.js application, featuring two layouts: one for desktop and one for mobile. It uses an array of routes with labels, icons, and links, where each route's active state is highlighted based on the current pathname using the usePathname hook. On desktop (md and above), the sidebar is a vertical menu with icons and labels, while on mobile, it becomes a horizontal navigation bar at the bottom of the screen, with icons stacked on top of labels. The cn utility function is used to conditionally apply styles based on the active route, providing a clean, user-friendly sidebar that adapts to different screen sizes.