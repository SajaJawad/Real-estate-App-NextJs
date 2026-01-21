import { mutation } from "./_generated/server";

const sampleData = [
  {
    title: "Modern Family House",
    description:
      "Spacious 4-bedroom family home with a large backyard and modern finishes.",
    price: 350000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2500,
    address: "123 Maple Street",
    city: "Denver",
    state: "CO",
    zipCode: "80205",
    propertyType: "house",
    status: "for-sale",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576941089067-2de3c901e126?auto=format&fit=crop&w=800&q=80",
    ],
    featured: true,
  },
  {
    title: "Luxury Apartment Downtown",
    description:
      "High-rise apartment with stunning city views and premium amenities.",
    price: 2200,
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    address: "500 Main Ave Apt 23B",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    propertyType: "apartment",
    status: "for-rent",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    ],
    featured: false,
  },
  {
    title: "Cozy Condo by the Beach",
    description: "Relax in this 2-bedroom condo just steps from the ocean.",
    price: 180000,
    bedrooms: 2,
    bathrooms: 1,
    area: 900,
    address: "88 Ocean Drive Unit 5C",
    city: "Miami",
    state: "FL",
    zipCode: "33139",
    propertyType: "condo",
    status: "sold",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    ],
    featured: false,
  },
  {
    title: "Townhouse with Garage",
    description: "3-story townhouse with private garage and modern kitchen.",
    price: 275000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1600,
    address: "77 Oakwood Lane",
    city: "Austin",
    state: "TX",
    zipCode: "73301",
    propertyType: "townhouse",
    status: "for-sale",
    images: [
      "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=800&q=80",
    ],
    featured: true,
  },
  {
    title: "Student Apartment",
    description: "Affordable 1-bedroom apartment near the university campus.",
    price: 950,
    bedrooms: 1,
    bathrooms: 1,
    area: 600,
    address: "42 College Street",
    city: "Boston",
    state: "MA",
    zipCode: "02115",
    propertyType: "apartment",
    status: "rented",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80",
    ],
    featured: false,
  },
];

export const seedProperties = mutation({
  handler: async (ctx) => {
    // Clear existing properties
    const existingProperties = await ctx.db.query("properties").collect();
    for (const property of existingProperties) {
      await ctx.db.delete(property._id);
    }

    // Insert new properties
    for (const property of sampleData) {
      await ctx.db.insert("properties", {
        ...property,
        propertyType: property.propertyType as
          | "house"
          | "apartment"
          | "condo"
          | "townhouse",
        status: property.status as
          | "for-sale"
          | "for-rent"
          | "sold"
          | "rented"
          | "for sale"
          | "for rent",
      });
    }
    return "Properties re-seeded successfully!";
  },
});
