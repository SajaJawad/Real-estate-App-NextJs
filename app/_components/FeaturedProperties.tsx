"use client";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import PropertyCard from "./PropertyCard";
import { ArrowBigRight } from "lucide-react";
import Link from "next/link";

function FeaturedProperties() {
  const featurdProperties = useQuery(api.properties.getFeaturedProperties);

  return (
    <div className=" p-24  mb-8 space-y-12">
      <h2 className="">Featured Properties</h2>

      {featurdProperties === undefined ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-200 animate-pulse rounded-lg h-80"
            ></div>
          ))}
        </div>
      ) : featurdProperties.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-gray-600 mb-4">
            No featured properties yet
          </h3>
          <Button>Add your Property</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featurdProperties?.slice(0, 3).map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      )}

      <div className="flex items-center justify-end">
        <Link href="/properties">
          <Button className="">
            Aee All <ArrowBigRight />
          </Button>
        </Link>
      </div>

      {/**Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
        <div className="text-center">
          <h3 className="text-4xl font-bold text-[#e04141]">+500</h3>
          <p className="text-gray-900">Properties Listed</p>
        </div>

        <div className="text-center">
          <h3 className="text-4xl font-bold text-[#e04141]">+200</h3>
          <p className="text-gray-900">Happy Clients</p>
        </div>

        <div className="text-center">
          <h3 className="text-4xl font-bold text-[#e04141]">+100</h3>
          <p className="text-gray-900">Cities Covered</p>
        </div>
      </div>
    </div>
  );
}

export default FeaturedProperties;
