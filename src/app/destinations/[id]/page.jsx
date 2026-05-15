import BookingCard from "@/components/BookingCard";
import { DeleteAlert } from "@/components/DeleteAlert";
import { EditModal } from "@/components/EditModal";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

import Image from "next/image";

import { FaCalendar } from "react-icons/fa";
import { LuMapPin } from "react-icons/lu";

const DestinationDetailsPage = async ({ params }) => {
  const { id } = await params;

  const { token } = await auth.api.getToken({
    headers: await headers(),
  });

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/destinations/${id}`,
    {
      headers: {
        authorization: `Bearer ${token}`,
      },
    },
  );
  const data = await res.json();
  const { imageUrl, price, destinationName, country, duration, description } =
    data;

  return (
    <div className="max-w-6xl mx-auto py-10 border rounded-lg p-6">
      <div className="flex justify-end gap-4">
        <EditModal data={data}></EditModal>
        <DeleteAlert data={data}></DeleteAlert>
      </div>
      <Image
        src={imageUrl}
        alt={destinationName}
        width={1000}
        height={600}
        className="rounded-lg mx-auto w-full h-auto object-cover"
      />
      <div className="flex justify-between gap-5 mt-6">
        <div className=" p-6 overflow-hidden">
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
          <h1 className="text-xl font-bold mt-5">Overview:</h1>
          <p className="text-gray-700 mt-4">{description}</p>
        </div>
        <div className="">
          <BookingCard data={data}></BookingCard>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetailsPage;
