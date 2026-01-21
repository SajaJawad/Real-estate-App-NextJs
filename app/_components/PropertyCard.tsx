"use client";
import Link from "next/link";
import { Property } from "../types";
import { useState } from "react";
import { Bath, Bed, MapPin, Square } from "lucide-react";

interface PropertyCardProps {
  property: Property;
}

function PropertyCard({ property }: PropertyCardProps) {
  const [imageSrc, setImageSrc] = useState(
    property?.images[0] || "https://placehold.co/600x400",
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "for-sale":
        return "bg-green-100 text-green-800";
      case "for-rent":
        return "bg-blue-100 text-blue-800";
      case "sold":
        return "bg-gray-100 text-gray-800";
      case "rented":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  const getStatusText = (status: string) => {
    switch (status) {
      case "for-sale":
        return "For Sale";
      case "for-rent":
        return "For Rent";
      case "sold":
        return "Sold";
      case "rented":
        return "Rented";
      default:
        return "status";
    }
  };

  return (
    <Link href={`/property/${property?._id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer">
        {/* Image */}
        <div className="relative h-48 w-full">
          {property.images && property.images.length > 0 ? (
            <img
              className="object-cover w-full h-full"
              alt="image"
              src={imageSrc}
              onError={() => setImageSrc("https://placehold.co/600x400")}
            />
          ) : (
            <div className="h-full w-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400">No Image</span>
            </div>
          )}
          {/*Status Badge */}
          <div className="absolute top-4 left-4">
            <span
              className={`${getStatusColor(property?.status)} p-2  rounded-full`}
            >
              {getStatusText(property?.status)}
            </span>
          </div>
          {/*Featured Badge */}

          {property?.featured && (
            <div className="absolute top-4 right-4">
              <span className="bg-yellow-500 p-2  text-black   rounded-full">
                Featchered
              </span>
            </div>
          )}
        </div>
        {/**Content */}
        <div className="p-4">
          {/*Price */}
          <div className="mb-2">
            <span className="text-2xl font-bold text-[#e04141]">
              {property?.price.toLocaleString("en-US")} $
            </span>
            {property.status === "for-rent" && (
              <span className="text-gray-600">/month</span>
            )}
          </div>
          {/*Title */}
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {property.title}
          </h3>

          {/*Location */}
          <div className="flex items-center text-gray-600 md-3">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">
              {property?.city} , {property?.state}
            </span>
          </div>

          {/*Property Details */}
          <div className="flex items-center justify-between text-gray-600">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Bed className="h-4 w-4 mr-1" />
                <span className="text-sm">{property?.bedrooms}</span>
              </div>
              <div className="flex items-center">
                <Bath className="h-4 w-4 mr-1" />
                <span className="text-sm">{property?.bathrooms}</span>
              </div>
              <div className="flex items-center">
                <Square className="h-4 w-4 mr-1" />
                <span className="text-sm">{property?.area} sq ft</span>
              </div>
            </div>
          </div>

          {/*Property Type */}
          <div className="mt-2">
            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full capitalize">
              {property?.propertyType.replace("-", "")}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default PropertyCard;
