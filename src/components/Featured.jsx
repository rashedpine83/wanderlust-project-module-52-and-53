import { Button } from "@heroui/react";
import { json } from "better-auth";
import React from "react";
import DestinationCard from "./DestinationCard";
import Link from "next/link";

const Featured = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/featured`);
  const destinations = await res.json();
  return (
    <div className="max-w-7xl mx-auto py-10">
      <div className="flex justify-between items-center">
        <div className="text-center">
          <h2 className="text-4xl font-bold">Featured Destinations</h2>
          <p>Discover the best destinations for your next adventure</p>
        </div>
        <Link href="/destinations">
          <Button
            variant="outline"
            className={"rounded-none border-cyan-600 border-2 text-cyan-600"}
          >
            all destinations
          </Button>
        </Link>
      </div>
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-10">
          {destinations.map((destination, index) => (
            <DestinationCard key={index} destination={destination} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Featured;
