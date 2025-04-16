"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "./ui/card";
import Image from "next/image";
import { CarIcon, Heart, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useRouter } from "next/navigation";
import useFetch from "@/hooks/use-fetch";
import { toggleSavedCar } from "@/actions/car-listing";
import { useAuth } from "@clerk/nextjs";
import { toast } from "sonner";


const CarCard = ({ car }) => {
  const [isSaved, setIsSaved] = useState(car.wishlisted);
  const router=useRouter();
  const {isSignedIn}=useAuth();

  // Use the useFetch hook
  const {
    loading: isToggling,
    fn: toggleSavedCarFn,
    data: toggleResult,
    error: toggleError,
  } = useFetch(toggleSavedCar);

  useEffect(() => {
    if (toggleResult?.success && toggleResult.saved !== isSaved) {
      setIsSaved(toggleResult.saved);
      toast.success(toggleResult.message);
    }
  }, [toggleResult, isSaved]);

  useEffect(() => {
    if (toggleError) {
      toast.error("Failed to update favorites");
    }
  }, [toggleError]);

  const handleToggleSave = async (e) => {
    e.preventDefault();

    if(!isSignedIn){
      toast.error("Please sign in to save cars");
      router.push("/sign-in");
      return;
    }

    if (isToggling) return;

    await toggleSavedCarFn(car.id);

  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition group py-0">
      <div className="relative h-48">
        {car.images && car.images.length > 0 ? (
          <div className="relative w-full h-full">
            <Image
              src={car.images[0]}
              alt={`${car.make} ${car.model}`}
              fill
              className="object-cover group-hover:scale-105 transition duration-300"
            />
          </div>
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <CarIcon className="h-12 w-12 text-gray-400" />
          </div>
        )}

        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-2 right-2 bg-white/90 rounded-full p-1.5 ${
            isSaved
              ? "text-red-500 hover:text-red-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
          onClick={handleToggleSave}
        >
          {isToggling ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Heart className={isSaved ? "fill-current" : ""} size={20} />
          )}
        </Button>
      </div>

      <CardContent className="p-4">
        <div className="flex flex-col mb-2">
          <h3 className="text-lg font-bold line-clamp-1">
            {car.make} {car.model}
          </h3>
          <span className="text-xl font-bold text-blue-600">
            ${car.price.toLocaleString()}
          </span>
        </div>



        <div className="text-gray-600 mb-2 flex items-center">
          <span>{car.year}</span>
          <span className="mx-2">•</span>
          <span>{car.transmission}</span>
          <span className="mx-2">•</span>
          <span>{car.fuelType}</span>
        </div>


        <div className="flex flex-wrap gap-1 mb-4">
          <Badge variant="outline" className="bg-gray-50">
            {car.bodyType}
          </Badge>
          <Badge variant="outline" className="bg-gray-50">
            {car.mileage.toLocaleString()} miles
          </Badge>
          <Badge variant="outline" className="bg-gray-50">
            {car.color}
          </Badge>
        </div>



         <div className="flex justify-between">
          <Button className="flex-1" onClick={() => {
              router.push(`/cars/${car.id}`);
            }}>
           View Car
          </Button>
         </div>






      </CardContent>
    </Card>
  );
};

export default CarCard;


//todo-->

// The CarCard component is a functional and interactive UI element designed to display detailed information about a car listing, with features such as saving cars to a wishlist, viewing car details, and handling loading states. The card displays a car's image, make, model, price, year, transmission, fuel type, body type, mileage, and color using a clean layout. It uses the useState hook to track the "saved" status of the car, which toggles when the heart icon is clicked, utilizing the toggleSavedCar function to update the car's wishlist status. The component checks if the user is signed in using useAuth from Clerk, and if not, it prompts them to sign in before allowing them to save the car. It also shows a loading spinner (Loader2) while the saving action is in progress, and once the action is completed, it updates the UI to reflect the new saved status. Error handling is in place to show a toast message if the save action fails. The useFetch custom hook is used to fetch and trigger the saving functionality, while toast notifications (sonner) inform the user of successful or failed actions. The card is responsive and includes a button that redirects the user to the car's detail page upon clicking. Additionally, the car image is displayed with a hover effect, and if no image is available, a placeholder icon is shown. The overall design is user-friendly, featuring a combination of badges to display key car features and intuitive buttons to enhance the user's interaction with the listing.