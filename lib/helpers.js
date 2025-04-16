export const serializeCarData = (car, wishlisted = false) => {
    return {
      ...car,
      price: car.price ? parseFloat(car.price.toString()) : 0,
      createdAt: car.createdAt?.toISOString(),
      updatedAt: car.updatedAt?.toISOString(),
      wishlisted: wishlisted,
    };
  };

  export const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };


  //todo-->

  // The serializeCarData function takes a car object and an optional wishlisted flag (defaulting to false), and returns a new object with several modifications: it converts the price property to a float (if it exists), serializes the createdAt and updatedAt properties to ISO date strings for consistency, and includes the wishlisted flag to indicate whether the car is added to the user's wishlist. This ensures that car data is uniformly structured and ready for display or further processing. The formatCurrency function, on the other hand, takes a numeric amount and formats it as a currency string in USD using the Intl.NumberFormat API. This function ensures that prices are displayed in a localized, user-friendly format, making it easier to present the car prices in a consistent and readable manner, particularly in an e-commerce or marketplace context. Both functions contribute to a clean, consistent, and user-friendly experience when handling and displaying car-related data in the application.