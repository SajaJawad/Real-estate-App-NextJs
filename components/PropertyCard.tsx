"use client";

import Image from "next/image";
import { Id } from "../convex/_generated/dataModel";

interface Property {
  _id: Id<"properties">;
  title: string;
  description: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  propertyType: string;
  status: string;
  images: string[];
  featured: boolean;
}

export function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white transition-all hover:shadow-xl dark:bg-zinc-900 shadow-sm border border-zinc-100 dark:border-zinc-800">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={
            property.images[0] ||
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop"
          }
          alt={property.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-900 backdrop-blur-sm dark:bg-black/80 dark:text-zinc-100">
            {property.status.replace("-", " ")}
          </span>
        </div>
        {property.featured && (
          <div className="absolute top-4 right-4">
            <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              Featured
            </span>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
            ${property.price.toLocaleString()}
            {property.status === "for-rent" && (
              <span className="text-sm font-normal text-zinc-500">/mo</span>
            )}
          </p>
          <span className="text-xs font-medium text-zinc-400 uppercase">
            {property.propertyType}
          </span>
        </div>

        <h3 className="mb-2 text-lg font-semibold text-zinc-900 transition-colors group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-400 truncate">
          {property.title}
        </h3>

        <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">
          {property.address}, {property.city}
        </p>

        <div className="flex items-center gap-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <div className="flex items-center gap-1 text-sm text-zinc-600 dark:text-zinc-400">
            <span className="font-semibold">{property.bedrooms}</span>
            <span>Beds</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-zinc-600 dark:text-zinc-400">
            <span className="font-semibold">{property.bathrooms}</span>
            <span>Baths</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-zinc-600 dark:text-zinc-400">
            <span className="font-semibold">{property.area}</span>
            <span>sqft</span>
          </div>
        </div>
      </div>
    </div>
  );
}
