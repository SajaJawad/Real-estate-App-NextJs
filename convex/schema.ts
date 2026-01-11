import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  properties: defineTable({
    title: v.string(),
    description: v.string(),
    price: v.number(),
    bedrooms: v.number(),
    bathrooms: v.number(),
    area: v.number(),
    address: v.string(),
    city: v.string(),
    state: v.string(),
    zipCode: v.string(),
    propertyType: v.string(),
    status: v.string(),
    images: v.array(v.string()),
    featured: v.boolean(),
  }),
});
