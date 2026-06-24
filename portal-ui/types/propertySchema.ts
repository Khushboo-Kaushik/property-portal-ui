import { z } from "zod";

export const propertySchema = z.object({
  square_footage: z
    .number()
    .min(500, "Square footage must be at least 500")
    .max(10000, "Square footage cannot exceed 10000"),

  bedrooms: z
    .number()
    .min(1, "Bedrooms must be at least 1")
    .max(10, "Bedrooms cannot exceed 10"),

  bathrooms: z
    .number()
    .min(1, "Bathrooms must be at least 1")
    .max(10, "Bathrooms cannot exceed 10"),

  year_built: z
    .number()
    .min(1900, "Year must be after 1900")
    .max(new Date().getFullYear(), "Invalid year"),

  lot_size: z
    .number()
    .min(1000, "Lot size must be at least 1000"),

  distance_to_city_center: z
    .number()
    .min(0, "Distance cannot be negative")
    .max(100, "Distance too large"),

  school_rating: z
    .number()
    .min(1, "School rating must be between 1 and 10")
    .max(10, "School rating must be between 1 and 10"),
});