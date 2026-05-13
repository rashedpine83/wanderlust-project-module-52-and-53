import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaCalendar } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { LuMapPin } from "react-icons/lu";

const DestinationCard = ({ destination }) => {
  const { _id, imageUrl, price, destinationName, country, duration } =
    destination;
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden p-4 mx-auto">
      <Image
        src={imageUrl}
        alt={destinationName}
        width={300}
        height={200}
        className="rounded-lg"
      />
      <div>
        <div className="flex items-center gap-2">
          <LuMapPin /> <span>{country}</span>
        </div>
        <div className="flex justify-between items-center mt-2">
          <div>
            <div>
              <h3 className="font-xl text-bold">{destinationName}</h3>
            </div>
            <div className="flex items-center gap-2">
              <FaCalendar /> <span>{duration}</span>
            </div>
          </div>
          <div>
            <p className="font-bold text-lg">${price}</p>
          </div>
        </div>
        <Link href={`/destinations/${_id}`}>
          <Button variant="outline" className="mt-4 text-cyan-500 w-full">
            <FiExternalLink />
            Book Now
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default DestinationCard;
