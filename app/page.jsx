import CarCard from "@/components/car-card";
import HomeSearch from "@/components/home-search";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { bodyTypes, carMakes, faqItems } from "@/lib/data";
import { Calendar, Car, ChevronRight, Shield } from "lucide-react";
import { SignedOut } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { getFeaturedCars } from "@/actions/home";

export default  async function Home() {

  const featuredCars=await getFeaturedCars();
  return (
    <div className="pt-20 flex flex-col">
      {/*Hero*/}

      <section className="relative py-16 md:py-28 dotted-background">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-8xl mb-4 gradient-title">
              Find Your Dream Car with DriftIQ AI
            </h1>
            <p className="text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
              {""}
              Advance AI Car Search and test drive from thousand of vehicles.
            </p>
          </div>

          {/* Search */}

          <HomeSearch />
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Featured Cars</h2>
            <Button variant="ghost" className="flex items-center" asChild>
              <Link href="/cars">
                View All <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car) => {
              return <CarCard key={car.id} car={car} />;
            })}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Browse by Make</h2>
            <Button variant="ghost" className="flex items-center" asChild>
              <Link href="/cars">
                View All <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {carMakes.map((make) => {
              return (
                <Link
                  key={make.name}
                  href={`/cars?make=${make.name}`}
                  className="bg-white rounded-lg shadow p-4 text-center hover:shadow-md transition cursor-pointer"
                >
                  <div className="h-16 w-auto mx-auto mb-2 relative">
                    <Image
                      src={make.image}
                      alt={make.name}
                      fill
                      style={{ objectFit: "contain" }}
                    ></Image>
                  </div>
                  <h3 className="font-medium">{make.name}</h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">
            Why Choose Our Platform
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 text-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Car className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Wide Selection</h3>
              <p className="text-gray-600">
                Thousands of verified vehicles from trusted dealerships and
                private sellers.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 text-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Easy Test Drive</h3>
              <p className="text-gray-600">
                Book a test drive online in minutes, with flexible scheduling
                options.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 text-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Secure Process</h3>
              <p className="text-gray-600">
                Verified listings and secure booking process for peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Browse by Body Type</h2>
            <Button variant="ghost" className="flex items-center" asChild>
              <Link href="/cars">
                View All <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bodyTypes.map((type) => (
              <Link
                key={type.name}
                href={`/cars?bodyType=${type.name}`}
                className="relative group cursor-pointer"
              >
                <div className="overflow-hidden rounded-lg flex justify-end h-28 mb-4 relative">
                  <Image
                    src={
                      type.imageUrl || `/body/${type.name.toLowerCase()}.webp`
                    }
                    alt={type.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent rounded-lg flex items-end">
                  <h3 className="text-white text-xl font-bold pl-4 pb-2 ">
                    {type.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className='w-full'>
            {faqItems.map((faq,index)=>{
             return  <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>
               {faq.answer}
              </AccordionContent>
            </AccordionItem>
            })}
          </Accordion>
        </div>
      </section>

      <section className="py-16 dotted-background text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Find Your dream car?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Join thousands of satisfied customers who found their perfect
          vehicle through our platform.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/cars">View All Cars</Link>
            </Button>
            <SignedOut>
              <Button size="lg" asChild>
                <Link href="/sign-up">Sign Up Now</Link>
              </Button>
            </SignedOut>
          </div>
        </div>


      </section>
    </div>
  );
}


//todo-->

// This code represents the homepage of a car marketplace application, designed with Next.js, React, and TailwindCSS. The page is structured with several sections to guide users through the platform's features and options. Here's a breakdown of the key parts:
// 1. Hero Section:
// * Heading: The main heading "Find Your Dream Car with DriftIQ AI" stands out with a gradient style.
// * Subheading: Describes the AI-powered car search functionality.
// * Search Bar: It includes a HomeSearch component that allows users to search for cars based on specific criteria.
// 2. Featured Cars Section:
// * Displays a grid of featured cars retrieved via the getFeaturedCars function.
// * Each car is displayed using the CarCard component, which includes car details like the make, model, price, and additional features.
// 3. Browse by Make Section:
// * Allows users to filter cars based on the car make. Each car make is represented as a clickable image and name.
// * Clicking a make redirects users to the filtered list of cars with that make.
// 4. Why Choose Our Platform Section:
// * A grid layout showcasing the platform's key selling points:
//     * Wide Selection: Thousands of verified vehicles.
//     * Easy Test Drive: Online test drive booking.
//     * Secure Process: Secure and verified listings.
// 5. Browse by Body Type Section:
// * This section allows users to browse cars based on body type.
// * The body types are displayed with images, and clicking on a body type will filter cars accordingly.
// 6. Frequently Asked Questions Section:
// * An accordion layout showing a list of frequently asked questions (FAQs). Each FAQ can be expanded to show its answer.
// 7. Call-to-Action Section:
// * A final section encouraging users to start browsing cars or sign up.
// * Includes a button to view all cars and another to sign up if the user is not logged in.
// Notes:
// * The SignedOut component is used to conditionally display the sign-up button for users who are not signed in.
// * Dynamic sections like Browse by Make and Browse by Body Type are generated by mapping over the respective data arrays (carMakes, bodyTypes).
// * CarCard components dynamically display car details, images, and a button to view more details.
// * There are some calls to action like "View All Cars" and "Sign Up Now," providing users clear navigation options.
// Example Flow:
// 1. A user lands on the homepage.
// 2. They can either start by searching for a car, viewing featured listings, or browsing by make or body type.
// 3. If they are not logged in, they can sign up directly from the homepage.
// 4. The page provides answers to common questions to help users make informed decisions.
// This structure makes the homepage both informative and interactive, leading to a user-friendly car browsing experience.
// 4o mini


