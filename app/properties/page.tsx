"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowBigRight } from "lucide-react";
import { useQuery } from "convex/react";
import { PropertyFilters as Filters } from "../types";
import { api } from "@/convex/_generated/api";
import { useState } from "react";
import PropertyCard from "../_components/PropertyCard";
import PropertyFilters from "../_components/PropertyFilters";

function page() {
  const [filters, setFilters] = useState<Filters>({});
  const properties = useQuery(api.properties.getProperties, filters);

  return (
    <div className=" p-24  mb-8 space-y-12">
      <h2 className="">All Properties</h2>

      <div className="flex items-center justify-end">
        <Link href="/properties">
          <Button className="">
            Add Property <ArrowBigRight />
          </Button>
        </Link>
      </div>

      <PropertyFilters filters={filters} onFiltersChange={setFilters} />

      {properties === undefined ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-200 animate-pulse rounded-lg h-80"
            ></div>
          ))}
        </div>
      ) : properties.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-gray-600 mb-4">
            No featured properties yet
          </h3>
          <Button>Add your Property</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties?.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}

export default page;
