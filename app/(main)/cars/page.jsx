import { getCarFilters } from '@/actions/car-listing'
import React from 'react'
import CarFilters from './_components/car-filters';
import { CarListings } from './_components/car-listing';


export const metadata = {
    title: "Cars | DriftIQ",
    description: "Browse and search for your dream car",
  };

const CarsPage = async () => {
    const filtersData=await getCarFilters();
  return (
    <div className='container mx-auto px-4 py-12'>
        <h1 className='text-6xl mb-4 gradient-title'>
            Browse Cars
        </h1>

        <div className='flex flex-col lg:flex-row gap-8'>
          <div className='w-full lg:w-80 flex-shrink-0'>
            {/* filters */}
            <CarFilters filters={filtersData.data}/>
          </div>
          <div className='flex-1'>
            {/* listing */}
            <CarListings/>
          </div>
        </div>
    </div>
  )
}

export default CarsPage


//todo-->

// The CarsPage component is designed to display a car browsing interface, where users can filter and view car listings. The page fetches car filter data using the getCarFilters function, which is passed as a prop to the CarFilters component, allowing users to refine their search based on various criteria. The layout is responsive, with the filters displayed on the left side for larger screens (using lg:flex-row), and the car listings shown on the right side. On smaller screens, the layout stacks vertically. The CarListings component is responsible for displaying the available cars based on the selected filters. This page also includes metadata for SEO, with a title and description indicating that users can browse and search for their ideal cars on DriftIQ.