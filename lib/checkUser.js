import { currentUser } from "@clerk/nextjs/server";
import { db } from "./prisma";

export const checkUser = async () => {
    const user = await currentUser();
    if (!user) {
        return null;
    }

    try {

        const loggedInUser = await db.user.findUnique({
            where: {
                clerkUserId: user.id,
            }
        });

        if (loggedInUser) {
            return loggedInUser;
        }

        const newUser = await db.user.create({
            data: {
                clerkUserId: user.id,
                imageUrl: user.imageUrl,
                email: user.emailAddresses[0].emailAddress,
                name: `${user.firstName} ${user.lastName}`,
            }
        });

        return newUser;

    } catch (error) {
        console.error("Error checking user:", error)
    }

}


//todo--->

// The checkUser function is designed to manage and verify a user's data within a database, particularly in a system that uses Clerk for authentication. It starts by retrieving the current authenticated user through Clerk's currentUser function. If no user is logged in, the function returns null. If a user is logged in, the function attempts to find the user in the database by searching for the clerkUserId. If the user already exists in the database, their information is returned. If not, the function creates a new user record in the database, including the user's clerkUserId, profile image URL, email address, and full name. If any errors occur during this process (such as database issues), they are caught and logged for debugging. This function ensures that each logged-in Clerk user is properly recorded in the database, either by retrieving existing data or creating a new user record.