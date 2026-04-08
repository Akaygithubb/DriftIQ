"use server";
import { serializeCarData } from "@/lib/helpers";
import { db } from "@/lib/prisma";
import { createClient } from "@/lib/supabase";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { v4 as uuidv4 } from "uuid";

const GEMINI_EXTRACTION_MODELS = (
  process.env.GEMINI_EXTRACTION_MODELS ||
  "gemini-2.5-flash,gemini-2.0-flash,gemini-2.0-flash-lite"
)
  .split(",")
  .map((model) => model.trim())
  .filter(Boolean);

function isQuotaError(error) {
  const message = String(error?.message || "");
  return (
    message.includes("429") ||
    message.includes("Too Many Requests") ||
    message.toLowerCase().includes("quota") ||
    message.toLowerCase().includes("exceeded")
  );
}

function isServiceUnavailableError(error) {
  const message = String(error?.message || "");
  return (
    message.includes("503") ||
    message.includes("Service Unavailable") ||
    message.toLowerCase().includes("high demand")
  );
}

function isModelNotFoundError(error) {
  const message = String(error?.message || "");
  return (
    message.includes("404") &&
    (message.toLowerCase().includes("not found") ||
      message.toLowerCase().includes("not supported"))
  );
}

// Function to convert File to base64
async function fileToBase64(file) {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  return buffer.toString("base64");
}

export async function processCarImageWithAI(file) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return {
        success: false,
        error: "AI_SERVICE_UNAVAILABLE",
        message: "No AI service configured. Please continue with manual entry.",
      };
    }

    const base64Image = await fileToBase64(file);
    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: file.type,
      }
    };

    const prompt = `
          Analyze this car image and extract the following information:
      1. Make (manufacturer)
      2. Model
      3. Year (approximately)
      4. Color
      5. Body type (SUV, Sedan, Hatchback, etc.)
      6. Mileage
      7. Fuel type (your best guess)
      8. Transmission type (your best guess)
      9. Price (your best guess)
      10. Short Description as to be added to a car listing

        Format your response as a clean JSON object with these fields:
      {
        "make": "",
        "model": "",
        "year": 0000,
        "color": "",
        "price": "",
        "mileage": "",
        "bodyType": "",
        "fuelType": "",
        "transmission": "",
        "description": "",
        "confidence": 0.0
      }

       For confidence, provide a value between 0 and 1 representing how confident you are in your overall identification.
      Only respond with the JSON object, nothing else.
          `;

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    let lastError = null;

    for (const modelName of GEMINI_EXTRACTION_MODELS) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent([imagePart, prompt]);
        const response = await result.response;
        const text = response.text();
        const cleanedText = text.replace(/```(?:json)?\n?/g, "").trim();
        const carDetails = JSON.parse(cleanedText);

        const requiredFields = [
          "make",
          "model",
          "year",
          "color",
          "bodyType",
          "price",
          "mileage",
          "fuelType",
          "transmission",
          "description",
          "confidence",
        ];

        const missingFields = requiredFields.filter(
          (field) => !(field in carDetails)
        );

        if (missingFields.length > 0) {
          throw new Error(
            `AI response missing required fields: ${missingFields.join(", ")}`
          );
        }

        return {
          success: true,
          data: carDetails,
        };
      } catch (modelError) {
        lastError = modelError;
        if (isQuotaError(modelError) || isModelNotFoundError(modelError)) {
          continue;
        }
        throw modelError;
      }
    }

    if (lastError) {
      throw lastError;
    }

  } catch (error) {
    console.error("AI processing error:", error);
    // Handle specific error types
    if (isQuotaError(error)) {
      return {
        success: false,
        error: "AI_QUOTA_EXCEEDED",
        message: "AI processing quota exceeded. Please continue with manual entry or try again tomorrow.",
      };
    }
    if (isServiceUnavailableError(error)) {
      return {
        success: false,
        error: "AI_SERVICE_UNAVAILABLE",
        message: "AI service temporarily unavailable. Please continue with manual entry.",
      };
    }
    if (isModelNotFoundError(error)) {
      return {
        success: false,
        error: "AI_MODEL_UNAVAILABLE",
        message:
          "Configured AI model is unavailable. Please update GEMINI_EXTRACTION_MODELS and try again.",
      };
    }
    return {
      success: false,
      error: "AI_PROCESSING_FAILED",
      message: "AI processing failed. Please continue with manual entry.",
    };
  }
}


export async function addCar({ carData, images }) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    // Create a unique folder name for this car's images
    const carId = uuidv4();
    const folderPath = `cars/${carId}`;

    // Initialize Supabase client for server-side operations
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    // Upload all images to Supabase storage
    const imageUrls = [];

    for (let i = 0; i < images.length; i++) {
      const base64Data = images[i];

      // Skip if image data is not valid
      if (!base64Data || !base64Data.startsWith("data:image/")) {
        console.warn("Skipping invalid image data");
        continue;
      }

      // Extract the base64 part (remove the data:image/xyz;base64, prefix)
      const base64 = base64Data.split(",")[1];
      const imageBuffer = Buffer.from(base64, "base64");

      // Determine file extension from the data URL
      const mimeMatch = base64Data.match(/data:image\/([a-zA-Z0-9]+);/);
      const fileExtension = mimeMatch ? mimeMatch[1] : "jpeg";

      // Create filename
      const fileName = `image-${Date.now()}-${i}.${fileExtension}`;
      const filePath = `${folderPath}/${fileName}`;

      // Upload the file buffer directly
      const { data, error } = await supabase.storage
        .from("car-images")
        .upload(filePath, imageBuffer, {
          contentType: `image/${fileExtension}`,
        });

      if (error) {
        console.error("Error uploading image:", error);
        throw new Error(`Failed to upload image: ${error.message}`);
      }

      // Get the public URL for the uploaded file
      const publicUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/car-images/${filePath}`; // disable cache in config

      imageUrls.push(publicUrl);
    }

    if (imageUrls.length === 0) {
      throw new Error("No valid images were uploaded");
    }

    // Add the car to the database
    const car = await db.car.create({
      data: {
        id: carId, // Use the same ID we used for the folder
        make: carData.make,
        model: carData.model,
        year: carData.year,
        price: carData.price,
        mileage: carData.mileage,
        color: carData.color,
        fuelType: carData.fuelType,
        transmission: carData.transmission,
        bodyType: carData.bodyType,
        seats: carData.seats,
        description: carData.description,
        status: carData.status,
        featured: carData.featured,
        images: imageUrls, // Store the array of image URLs
      },
    });

    // Revalidate the cars list page
    revalidatePath("/admin/cars");

    return {
      success: true,
    };
  } catch (error) {
    throw new Error("Error adding car:" + error.message);
  }
}



export async function getCars(search = "") {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    let where = {};

    if (search) {
      where.OR = [
        { make: { contains: search, mode: "insensitive" } },
        { model: { contains: search, mode: "insensitive" } },
        { color: { contains: search, mode: "insensitive" } },
      ];
    }

    const cars = await db.car.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });


    const serializedCars = cars.map(serializeCarData);

    return {
      success: true,
      data: serializedCars,
    };

  } catch (error) {
    console.error("Error fetching cars:", error);
    return {
      success: false,
      error: error.message,
    };


  }
}


export async function deleteCar(id) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    const car = await db.car.findUnique({
      where: { id },
      select: { images: true },
    });


    if (!car) {
      return {
        success: false,
        error: "Car not found",
      };
    }


    await db.car.delete({
      where: { id },
    });




    try {

      const cookieStore = cookies();
      const supabase = createClient(cookieStore);

      const filePaths = car.images.map((imageUrl) => {
        const url = new URL(imageUrl);
        const pathMatch = url.pathname.match(/\/car-images\/(.*)/);
        return pathMatch ? pathMatch[1] : null;
      }).filter(Boolean);

      if (filePaths.length > 0) {
        const { error } = await supabase.storage
          .from("car-images")
          .remove(filePaths);

        if (error) {
          console.error("Error deleting images:", error);
          // We continue even if image deletion fails
        }
      }

    } catch (storageError) {
      console.error("Error with storage operations:", storageError);
    }

    revalidatePath("/admin/cars");

    return {
      success: true,
    };

  } catch (error) {
    console.error("Error deleting car:", error);
    return {
      success: false,
      error: error.message,
    };
  }


}


export async function updateCarStatus(id, { status, featured }) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");



    const updateData = {};

    if (status !== undefined) {
      updateData.status = status;
    }

    if (featured !== undefined) {
      updateData.featured = featured;
    }

    await db.car.update({
      where: { id },
      data: updateData,
    });

    revalidatePath("/admin/cars");

    return {
      success: true,
    };

  } catch (error) {
    console.error("Error updating car status:", error);
    return {
      success: false,
      error: error.message,
    };
  }
}

//todo-->

//Yeh file DriftIQ ke admin panel ke liye server-side functionality handle karti hai, jisme car image AI se analyze karne, Supabase me image upload karne, aur car ke CRUD operations (create, read, update, delete) ka pura backend logic likha gaya hai. processCarImageWithAI() Google Gemini AI ko use karke ek car image se car ki details (make, model, color, year, fuel type, price etc.) extract karta hai aur structured JSON return karta hai. addCar() user se car data aur base64 images leta hai, Supabase storage me images upload karta hai, unka public URL generate karta hai, aur phir car ko database me store karta hai (ek unique uuid ke saath folder bhi create karta hai). getCars(search) function admin ke dashboard me car listing ke liye cars fetch karta hai, optional search filter ke saath. deleteCar(id) function specified car ko DB se delete karta hai aur Supabase storage se bhi uske images hata deta hai. updateCarStatus() kisi bhi car ka status (e.g., AVAILABLE, SOLD, UNAVAILABLE) ya featured status ko update karta hai. Har function Clerk ke authentication se protected hai, Prisma ORM ke through DB access karta hai, aur revalidatePath() ka use karta hai taaki frontend turant updated data dikhaye. Overall yeh file DriftIQ ka full admin-level car lifecycle control karti hai — from image to inventory.
