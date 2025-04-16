"use server";
import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function getDealershipInfo() {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user) throw new Error("User not found");


        let dealership = await db.dealershipInfo.findFirst({
            include: {
                workingHours: {
                    orderBy: {
                        dayOfWeek: "asc",
                    },
                },
            },
        });


        if (!dealership) {
            dealership = await db.dealershipInfo.create({
                data: {
                    // Default values will be used from schema
                    workingHours: {
                        create: [
                            {
                                dayOfWeek: "MONDAY",
                                openTime: "09:00",
                                closeTime: "18:00",
                                isOpen: true,
                            },
                            {
                                dayOfWeek: "TUESDAY",
                                openTime: "09:00",
                                closeTime: "18:00",
                                isOpen: true,
                            },
                            {
                                dayOfWeek: "WEDNESDAY",
                                openTime: "09:00",
                                closeTime: "18:00",
                                isOpen: true,
                            },
                            {
                                dayOfWeek: "THURSDAY",
                                openTime: "09:00",
                                closeTime: "18:00",
                                isOpen: true,
                            },
                            {
                                dayOfWeek: "FRIDAY",
                                openTime: "09:00",
                                closeTime: "18:00",
                                isOpen: true,
                            },
                            {
                                dayOfWeek: "SATURDAY",
                                openTime: "10:00",
                                closeTime: "16:00",
                                isOpen: true,
                            },
                            {
                                dayOfWeek: "SUNDAY",
                                openTime: "10:00",
                                closeTime: "16:00",
                                isOpen: false,
                            },
                        ],
                    },
                },
                include: {
                    workingHours: {
                        orderBy: {
                            dayOfWeek: "asc",
                        },
                    },
                },
            });
        }


        return {
            success: true,
            data: {
                ...dealership,
                createdAt: dealership.createdAt.toISOString(),
                updatedAt: dealership.updatedAt.toISOString(),
            },
        };

    } catch (error) {
        throw new Error("Error fetching dealership info:" + error.message);

    }
}


export async function saveWorkingHours(workingHours) {

    try {

        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user || user.role !== "ADMIN") throw new Error("Unauthorized: Admin access required");

        const dealership = await db.dealershipInfo.findFirst();

        if (!dealership) {
            throw new Error("Dealership info not found");
        }


        await db.workingHour.deleteMany({
            where: { dealershipId: dealership.id },
        });


        for (const hour of workingHours) {
            await db.workingHour.create({
                data: {
                    dayOfWeek: hour.dayOfWeek,
                    openTime: hour.openTime,
                    closeTime: hour.closeTime,
                    isOpen: hour.isOpen,
                    dealershipId: dealership.id,
                },
            });
        }

        revalidatePath("/admin/settings");
        revalidatePath("/");

        return {
            success: true,
        };

    } catch (error) {
        throw new Error("Error saving working hours:" + error.message);
    }

}


export async function getUsers() {

    try {

        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user || user.role !== "ADMIN") throw new Error("Unauthorized: Admin access required");

        const users = await db.user.findMany({
            orderBy: { createdAt: "desc" },
          });
          
          return {
            success: true,
            data: users.map((user) => ({
              ...user,
              createdAt: user.createdAt.toISOString(),
              updatedAt: user.updatedAt.toISOString(),
            })),
          };
        
    } catch (error) {
        throw new Error("Error fetching users:" + error.message);
    }

}


export async function updateUserRole(userId, role) {
  try {

    const { userId: adminId } = await auth();
    if (!adminId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
        where: { clerkUserId: adminId },
    });

    if (!user || user.role !== "ADMIN") throw new Error("Unauthorized: Admin access required");

    await db.user.update({
        where: { id: userId },
        data: { role },
      });

      revalidatePath("/admin/settings");

    return {
      success: true,
    };
    
  } catch (error) {
    throw new Error("Error updating user role:" + error.message);
  }
}


//todo-->

// This module provides several administrative functions related to managing dealership information, working hours, and user roles:
// 1. getDealershipInfo: Retrieves the current dealership information, including working hours. If no dealership info exists, it creates default working hours and returns the dealership data.
// 2. saveWorkingHours: Allows administrators to update the working hours for the dealership. The function deletes existing hours and creates new ones based on the input provided, and also revalidates certain paths to ensure data consistency.
// 3. getUsers: Retrieves a list of all users, ordered by creation date. This function ensures that only users with "ADMIN" roles can access this information.
// 4. updateUserRole: Allows an administrator to update a user's role (e.g., "USER", "ADMIN"). The function verifies that the requester has an "ADMIN" role before performing the update and revalidates paths after the change.
// The module uses authentication checks through the Clerk system to ensure that the user has the necessary permissions for each action. The operations interact with a database via Prisma ORM and include error handling to ensure smooth operations.
