import DestinationCard from "@/components/DestinationCard";
import React from "react";

const DestinationPage = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/destinations`,
    {
      cache: "no-store",
    },
  );
  const data = await res.json();
  console.log("Destinations Data:", data);
  return (
    <div className="max-w-7xl mx-auto py-10">
      <h2 className="text-2xl font-bold">All Destinations</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-10">
        {data.map((destination, index) => (
          <DestinationCard key={index} destination={destination} />
        ))}
      </div>
    </div>
  );
};

export default DestinationPage;
