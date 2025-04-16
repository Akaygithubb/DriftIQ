"use server";

import aj from "@/lib/arcjet";
import { serializeCarData } from "@/lib/helpers";
import { db } from "@/lib/prisma";
import { request } from "@arcjet/next";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function getFeaturedCars(limit = 3) {
   try {
      const cars = await db.car.findMany({
         where: {
            featured: true,
            status: "AVAILABLE"
         },
         take: limit,
         orderBy: { createdAt: "desc" },
      })

      return cars.map(serializeCarData);
   } catch (error) {
      throw new Error("Error fetching featured cars:" + error.message);
   }
}


// Function to convert File to base64
async function fileToBase64(file) {
   const bytes = await file.arrayBuffer();
   const buffer = Buffer.from(bytes);
   return buffer.toString("base64");
}


export async function processImageSearch(file) {
   try {

      const req = await request();

      const decision = await aj.protect(req, {
         requested: 1,
      })

      if (decision.isDenied()) {
         if (decision.reason.isRateLimit()) {
            const { remaining, reset } = decision.reason;
            console.error({
               code: "RATE_LIMIT_EXCEEDED",
               details: {
                  remaining,
                  resetInSeconds: reset,
               },
            });
            throw new Error("Too many requests. Please try again later.");
         }

         throw new Error("Request blocked");

      }

      // Check if API key is available
      if (!process.env.GEMINI_API_KEY) {
         throw new Error("Gemini API key is not configured");
      }


      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      // Convert image file to base64
      const base64Image = await fileToBase64(file);

      // Create image part for the model
      const imagePart = {
         inlineData: {
            data: base64Image,
            mimeType: file.type,
         },
      };

      // Define the prompt for car search extraction
      const prompt = `
        Analyze this car image and extract the following information for a search query:
      1. Make (manufacturer)
      2. Body type (SUV, Sedan, Hatchback, etc.)
      3. Color

      Format your response as a clean JSON object with these fields:
      {
        "make": "",
        "bodyType": "",
        "color": "",
        "confidence": 0.0
      }

      For confidence, provide a value between 0 and 1 representing how confident you are in your overall identification.
      Only respond with the JSON object, nothing else.
    `;

      // Get response from Gemini
      const result = await model.generateContent([imagePart, prompt]);
      const response = await result.response;
      const text = response.text();
      const cleanedText = text.replace(/```(?:json)?\n?/g, "").trim();

      try {
         const carDetails = JSON.parse(cleanedText);

         return {
            success: true,
            data: carDetails,
         };
      } catch (parseError) {
         console.error("Failed to parse AI response:", parseError);
         console.log("Raw response:", text);
         return {
            success: false,
            error: "Failed to parse AI response",
         }
      }





   } catch (error) {
      throw new Error("AI Search error:" + error.message);
   }

}

//todo-->

//This module provides two primary functionalities: fetching featured cars from a database and processing car image searches using Google’s Generative AI. The getFeaturedCars function retrieves a specified number of featured cars from the database, filtering by availability and sorting them based on the creation date. It then serializes the car data for further use. The processImageSearch function allows users to upload a car image, which is then converted into a base64-encoded string. The image is sent to the Google Generative AI model with a detailed prompt that asks the model to extract key information about the car, including its make, body type, color, and confidence score. The AI model returns a clean JSON response containing these details, which is parsed and returned. If any errors occur during the process, appropriate error handling ensures a clear response. This module is designed to enable efficient car image recognition and featured car retrieval for use in applications such as car marketplaces or automotive research tools.