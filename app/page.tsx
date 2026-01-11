"use client";

import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { PropertyCard } from "@/components/PropertyCard";
import { UserButton } from "@clerk/nextjs";

export default function Home() {
  const properties = useQuery(api.properties.get);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans transition-colors duration-300">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-black/80">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
              Horizon Estates
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className="text-sm font-medium text-zinc-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
            >
              Buy
            </a>
            <a
              href="#"
              className="text-sm font-medium text-zinc-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
            >
              Rent
            </a>
            <a
              href="#"
              className="text-sm font-medium text-zinc-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
            >
              Sell
            </a>
            <a
              href="#"
              className="text-sm font-medium text-zinc-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
            >
              About
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 space-y-4 text-center sm:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
            Find your perfect{" "}
            <span className="text-indigo-600 dark:text-indigo-400">home</span>
          </h1>
          <p className="max-w-2xl text-lg text-zinc-500 dark:text-zinc-400">
            Browse our curated collection of premium properties. From luxury
            downtown apartments to cozy family houses, find the one that fits
            your lifestyle.
          </p>
        </div>

        {!properties ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
          </div>
        ) : properties.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zinc-200 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-xl font-medium text-zinc-600 dark:text-zinc-400">
              No properties found.
            </p>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">
              Try importing more data to see results here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        )}
      </main>

      <footer className="mt-24 border-t border-zinc-200 py-12 dark:border-zinc-800">
        <div className="container mx-auto px-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
          <p>© 2026 Horizon Estates. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
