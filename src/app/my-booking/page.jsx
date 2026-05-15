import { BookingDeleteAlert } from "@/components/BookingDeleteAlert";
import { auth } from "@/lib/auth";

import { headers } from "next/headers";
import Image from "next/image";
import React from "react";

const MyBookingPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  const { token } = await auth.api.getToken({
    headers: await headers(),
  });

  const user = session?.user;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_URL}/bookings/${user?.id}`,
    {
      headers: {
        authorization: `Bearer ${token}`,
      },
    },
  );
  const bookings = await res.json();

  return (
    <div className="max-w-7xl mx-auto mt-10">
      <h1 className="text-3xl font-bold text-center">My Bookings</h1>
      <div className="mt-8">
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="border p-4 mb-4 flex gap-4 items-center"
          >
            <Image
              src={booking.imageUrl}
              alt={booking.destinationName}
              width={300}
              height={200}
            />
            <div>
              <h2 className="text-xl font-bold">{booking.destinationName}</h2>
              <p>Price: ${booking.price}</p>
              <p>
                Departure Date:{" "}
                {new Date(booking.departureDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <BookingDeleteAlert bookingId={booking._id}></BookingDeleteAlert>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookingPage;
