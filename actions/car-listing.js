"use server";
import { serializeCarData } from "@/lib/helpers";
import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function getCarFilters(params) {

    try {



        const makes = await db.car.findMany({
            where: { status: "AVAILABLE" },
            select: { make: true },
            distinct: ["make"],
            orderBy: { make: "asc" },

        }
        )

        // Get unique body types
        const bodyTypes = await db.car.findMany({
            where: { status: "AVAILABLE" },
            select: { bodyType: true },
            distinct: ["bodyType"],
            orderBy: { bodyType: "asc" },
        });

        // Get unique fuel types
        const fuelTypes = await db.car.findMany({
            where: { status: "AVAILABLE" },
            select: { fuelType: true },
            distinct: ["fuelType"],
            orderBy: { fuelType: "asc" },
        });

        // Get unique transmissions
        const transmissions = await db.car.findMany({
            where: { status: "AVAILABLE" },
            select: { transmission: true },
            distinct: ["transmission"],
            orderBy: { transmission: "asc" },
        });

        // Get min and max prices using Prisma aggregations
        const priceAggregations = await db.car.aggregate({
            where: { status: "AVAILABLE" },
            _min: { price: true },
            _max: { price: true },
        });

        return {
            success: true,
            data: {
                makes: makes.map((item) => item.make),
                bodyTypes: bodyTypes.map((item) => item.bodyType),
                fuelTypes: fuelTypes.map((item) => item.fuelType),
                transmissions: transmissions.map((item) => item.transmission),
                priceRange: {
                    min: priceAggregations._min.price
                        ? parseFloat(priceAggregations._min.price.toString())
                        : 0,
                    max: priceAggregations._max.price
                        ? parseFloat(priceAggregations._max.price.toString())
                        : 100000,
                },
            },
        };

    } catch (error) {
        throw new Error("Error fetching car filters:" + error.message);
    }

}


export async function getCars({
    search = "",
    make = "",
    bodyType = "",
    fuelType = "",
    transmission = "",
    minPrice = 0,
    maxPrice = Number.MAX_SAFE_INTEGER,
    sortBy = "newest", // Options: newest, priceAsc, priceDesc
    page = 1,
    limit = 6,
}) {
    try {
        const { userId } = await auth();
        let dbUser = null;

        if (userId) {
            dbUser = await db.user.findUnique({
                where: { clerkUserId: userId },
            });
        }
        // Build where conditions
        let where = {
            status: "AVAILABLE",
        };

        if (search) {
            where.OR = [
                { make: { contains: search, mode: "insensitive" } },
                { model: { contains: search, mode: "insensitive" } },
                { description: { contains: search, mode: "insensitive" } },
            ];
        }

        if (make) where.make = { equals: make, mode: "insensitive" };
        if (bodyType) where.bodyType = { equals: bodyType, mode: "insensitive" };
        if (fuelType) where.fuelType = { equals: fuelType, mode: "insensitive" };
        if (transmission)
            where.transmission = { equals: transmission, mode: "insensitive" };

        where.price = {
            gte: parseFloat(minPrice) || 0,
        };

        if (maxPrice && maxPrice < Number.MAX_SAFE_INTEGER) {
            where.price.lte = parseFloat(maxPrice);
        }

        const skip = (page - 1) * limit;


        // Determine sort order
        let orderBy = {};
        switch (sortBy) {
            case "priceAsc":
                orderBy = { price: "asc" };
                break;
            case "priceDesc":
                orderBy = { price: "desc" };
                break;
            case "newest":
            default:
                orderBy = { createdAt: "desc" };
                break;
        }
        const totalCars = await db.car.count({ where });

        const cars = await db.car.findMany({
            where,
            take: limit,
            skip,
            orderBy,
        });

        let wishlisted = new Set();
        if (dbUser) {
            const savedCars = await db.userSavedCar.findMany({
                where: { userId: dbUser.id },
                select: { carId: true },
            });

            wishlisted = new Set(savedCars.map((saved) => saved.carId));
        }

        // Serialize and check wishlist status
        const serializedCars = cars.map((car) =>
            serializeCarData(car, wishlisted.has(car.id))
        );

        return {
            success: true,
            data: serializedCars,
            pagination: {
                total: totalCars,
                page,
                limit,
                pages: Math.ceil(totalCars / limit),
            },
        };
    } catch (error) {
        throw new Error("Error fetching cars:" + error.message);
    }
}


export async function toggleSavedCar(carId) {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user) throw new Error("User not found");

        const car = await db.car.findUnique({
            where: { id: carId },
        });

        if (!car) {
            return {
                success: false,
                error: "Car not found",
            };
        }

        // Check if car is already saved
        const existingSave = await db.userSavedCar.findUnique({
            where: {
                userId_carId: {
                    userId: user.id,
                    carId,
                },
            },
        });

        if (existingSave) {
            await db.userSavedCar.delete({
                where: {
                    userId_carId: {
                        userId: user.id,
                        carId,
                    },
                },
            });
            revalidatePath(`/saved-cars`);
            return {
                success: true,
                saved: false,
                message: "Car removed from favorites",
            };

        }

        // If car is not saved, add it
        await db.userSavedCar.create({
            data: {
                userId: user.id,
                carId,
            },
        });

        revalidatePath(`/saved-cars`);
        return {
            success: true,
            saved: true,
            message: "Car added to favorites",
        };
    } catch (error) {
        throw new Error("Error toggling saved car:" + error.message);
    }

}

export async function getSavedCars() {
    try {
        const { userId } = await auth();
        if (!userId) {
            return {
                success: false,
                error: "Unauthorized",
            };
        }

        // Get the user from our database
        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user) {
            return {
                success: false,
                error: "User not found",
            };
        }

        // Get saved cars with their details
        const savedCars = await db.userSavedCar.findMany({
            where: { userId: user.id },
            include: {
                car: true,
            },
            orderBy: { savedAt: "desc" },
        });

        // Extract and format car data
        const cars = savedCars.map((saved) => serializeCarData(saved.car));

        return {
            success: true,
            data: cars,
        };
    } catch (error) {
        console.error("Error fetching saved cars:", error);
        return {
            success: false,
            error: error.message,
        };
    }
}

export async function getCarById(carId) {
    try {
      // Step 1: Get the car first
      const car = await db.car.findUnique({
        where: { id: carId },
      });
  
      if (!car) {
        return {
          success: false,
          error: "Car not found",
        };
      }
  
      // Step 2: Get the current user (if logged in)
      const { userId } = await auth();
      let dbUser = null;
      if (userId) {
        dbUser = await db.user.findUnique({
          where: { clerkUserId: userId },
        });
      }
  
      // Step 3: Check if car is wishlisted
      let isWishlisted = false;
      if (dbUser) {
        const savedCar = await db.userSavedCar.findUnique({
          where: {
            userId_carId: {
              userId: dbUser.id,
              carId,
            },
          },
        });
        isWishlisted = !!savedCar;
      }
  
      // Step 4: Check for test drive
      let existingTestDrive = null;
      if (dbUser) {
        existingTestDrive = await db.testDriveBooking.findFirst({
          where: {
            carId,
            userId: dbUser.id,
            status: { in: ["PENDING", "CONFIRMED", "COMPLETED"] },
          },
          orderBy: {
            createdAt: "desc",
          },
        });
      }
  
      let userTestDrive = null;
      if (existingTestDrive) {
        userTestDrive = {
          id: existingTestDrive.id,
          status: existingTestDrive.status,
          bookingDate: existingTestDrive.bookingDate.toISOString(),
        };
      }
  
      // Step 5: Fetch dealership info
      const dealership = await db.dealershipInfo.findFirst({
        include: {
          workingHours: true,
        },
      });
  
      const formattedDealership = dealership
        ? {
            ...dealership,
            createdAt: dealership.createdAt.toISOString(),
            updatedAt: dealership.updatedAt.toISOString(),
            workingHours: dealership.workingHours.map((hour) => ({
              ...hour,
              createdAt: hour.createdAt.toISOString(),
              updatedAt: hour.updatedAt.toISOString(),
            })),
          }
        : null;
  
      // ✅ Step 6: Final return
      return {
        success: true,
        data: {
          ...serializeCarData(car, isWishlisted),
          testDriveInfo: {
            userTestDrive,
            dealership: formattedDealership,
          },
        },
      };
    } catch (error) {
      console.error("Error fetching car by ID:", error);
      throw new Error("Error fetching car details.");
    }
  }

  //todo--->

  //Yeh server action file DriftIQ ke car listing, filtering aur user interaction functionalities handle karti hai. getCarFilters() function sabhi available cars ke unique filters (make, body type, fuel type, transmission) aur price range (min-max) ko fetch karta hai, taaki frontend dropdowns ke liye data mile. getCars() function filters, search, sorting (priceAsc, priceDesc, newest), pagination, aur user ki wishlist data ke base par cars laata hai aur serialized format me return karta hai. toggleSavedCar() ek specific car ko user ke favourites me add/remove karta hai (wishlist toggle), aur getSavedCars() function user ke saved cars ko full detail ke saath return karta hai. getCarById() ek specific car ki details laata hai, saath hi check karta hai ki user ne us car ke liye koi test drive book ki hai ya nahi (aur kya status hai), aur dealership info bhi include karta hai (jaise working hours etc). Saare functions Clerk ke auth system se protected hain, Prisma ORM ka use karke DB interaction hota hai, aur revalidatePath() use kiya gaya hai taaki data update hone ke baad pages auto-refresh ho jayein. Overall yeh file public-facing car exploration, filtering aur interaction ke backend ko complete control karti hai.